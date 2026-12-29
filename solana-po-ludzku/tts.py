import sherpa_onnx as s, glob
W=__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/models/'
def supertonic(th=2):
    d=W+'sherpa-onnx-supertonic-3-tts-int8-2026-05-11/'
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=s.OfflineTtsSupertonicModelConfig(
      duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',
      vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=th)))
def say(t,text,sid,speed=1.1,steps=12):
    g=s.GenerationConfig(); g.sid=sid; g.num_steps=steps; g.speed=speed; g.extra['lang']='pl'
    a=t.generate(text,g); return a.samples,a.sample_rate
def asr(th=2):
    d=W+'sherpa-onnx-whisper-small/small-'
    return s.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='pl',num_threads=th)
def hear(r,x,sr):
    st=r.create_stream(); st.set_option('max_tokens_per_second','25'); st.accept_waveform(sr,x); r.decode_stream(st); return st.result.text
