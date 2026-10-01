function Paddle(x, y, w, h, a) {
  var options = {
    angle: a,
    isStatic: true,
    friction: 1,
    frictionAir: 0,
    restitution: 1,
    frictionStatic: 1,
//    inertia: Infinity,
//    inverseInertia: 0
  }
  
  this.body = Bodies.rectangle(x, y, w, h, options);
  this.w = w;
  this.h = h;
}