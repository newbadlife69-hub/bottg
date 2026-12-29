# Efekty odcinka 1, uruchamiane przez audio.py
a=C['a1'];put(fx,s('a1')+(a['e']-a['s'])*.72,pop(700),.4)
for t in(s('a2')+1.35,s('e1')+1.55,s('i2')+.95,s('f2')+(C['f2']['e']-s('f2'))*.5,s('g2')+1.65):put(fx,t,ding(),.17)
for t in(s('b1')+.75,s('b2'),s('c1')+1.15,s('d1')+.35,s('e1')+.62,s('g2')+.55,s('i1')+.7):put(fx,t,pop(),.32)
put(fx,s('e1')+.9,whoosh(.6),.35)
for k in range(8):put(fx,s('e2')+.05+k*.15,pop(380+k*45),.2);put(fx,s('f1')+.45+k*.2,pop(480+k*50),.17)
put(fx,s('h1')-.05,thud(),.4);put(fx,s('h2')+.75,thud(),.28)
