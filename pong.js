window.onload = function() {
  // canvas=document.getElementById("canvas");
  // c = canvas.getContext("2d");
  background=document.getElementById("BackGround");
  context = background.getContext("2d");
  canv=document.getElementById("world");
  ctx = canv.getContext("2d");
  setup();
  document.addEventListener("keydown",keyPush);
  setSpeed = setInterval(game,1/1);
}

var Engine = Matter.Engine,
    Render = Matter.Render,
    World = Matter.World,
    Bodies = Matter.Bodies;
    Body = Matter.Body;
var engine;
var render;
var world;
var circles = [];
var wall1;
var wall2;
var wall3;
var wall4;
var paddle1;
var paddle2;
var ball;
var paddleSpeed = 50;
var score1 = 0;
var score2 = 0;
var serve = 1;

function setup() {
  engine = Engine.create();
  render = Render.create({
    element: document.body,
    engine: engine,
    canvas: canv,
    options: {
      width: canv.width,
      height: canv.height,
      wireframes: false
    }
  });
  
  world = engine.world;
  Engine.run(engine);
  Render.run(render);

  engine.world.gravity.y = 0;
  engine.world.gravity.x = 0;

  ball = new Ball(675, 340, 15);
  World.add(world, ball.body);
  Body.setVelocity( ball.body, {x: 5, y: Math.floor(Math.random() * 10) - 5});
  
  paddle1 = new Paddle(75, 335, 25, 100, 0);
  paddle2 = new Paddle(1275, 335, 25, 100, 0);
  World.add(world, [paddle1.body, paddle2.body]);

/*
  var options = {
    isStatic: true,
    friction: 0,
    frictionAir: 0,
    restitution: 1,
    frictionStatic: 0,
    inertia: Infinity,
    inverseInertia: 0
  }
*/
  wall1=new Boundary(675, 670, 50, canv.width, 90/180*Math.PI);
  wall2=new Boundary(675, -25, 50, canv.width, 90/180*Math.PI);
//  wall3=new Boundary(-25, 340, canv.height*2, 50, 90/180*Math.PI);
//  wall4=new Boundary(1375, 340, canv.height*2, 50, 90/180*Math.PI);
  World.add(world, [wall1.body, wall2.body/*, wall3.body, wall4.body*/]);
}

function checkBall() {
  if (ball.body.position.x < -15) {
    score2 += 1;
  } else if (ball.body.position.x > 1365) {
    score1 += 1;
  }
  
  if (ball.body.position.x < -15 || ball.body.position.x > 1365) {
    World.remove(world, ball.body);
    ball = new Ball(675, 340, 15);
    World.add(world, ball.body);
    Body.setPosition( paddle1.body, {x: 75, y: 335});
    Body.setPosition( paddle2.body, {x: 1275, y: 335});
    serve*=-1;
    Body.setVelocity( ball.body, {x: serve*5, y: Math.floor(Math.random() * 10) - 5});
  }
}

function checkPosition() {
    if (paddle1.body.position.y > canv.height-40) {
      Body.setPosition( paddle1.body, {x: 75, y: paddle1.body.position.y - paddleSpeed});
    } else if (paddle1.body.position.y < 25) {
      Body.setPosition( paddle1.body, {x: 75, y: paddle1.body.position.y + paddleSpeed});
    }
    
    if (paddle2.body.position.y > canv.height-40) {
      Body.setPosition( paddle2.body, {x: 1275, y: paddle2.body.position.y - paddleSpeed});
    } else if (paddle2.body.position.y < 25) {
      Body.setPosition( paddle2.body, {x: 1275, y: paddle2.body.position.y + paddleSpeed});
    }
}

function game() {
  if (score1==11) {
    context.font = "70px Arial Black";
    context.fillStyle = "white";
    context.fillText("Player1 Wins!", 425,300);
    Render.stop(render);
    Engine.stop(engine);
  } else if (score2==11) {
    context.font = "70px Arial Black";
    context.fillStyle = "white";
    context.fillText("Player2 Wins!", 425,300);
    Render.stop(render);
    Engine.stop(engine);
  }

  context.clearRect(0, 0, background.width, background.height);
  checkBall();
  context.font = "150px Impact";
  context.fillStyle = "white";
  context.fillText(score1, 425,200);
  context.fillText(score2, 825,200);
}
function keyPush(evt) {

    switch(evt.keyCode) {
        case 87:
          Body.setPosition( paddle1.body, {x: 75, y: paddle1.body.position.y - paddleSpeed});
          checkPosition();
          break;
  
        case 83:
          Body.setPosition( paddle1.body, {x: 75, y: paddle1.body.position.y + paddleSpeed});
          checkPosition();
          break;
          
        case 40:
          Body.setPosition( paddle2.body, {x: 1275, y: paddle2.body.position.y + paddleSpeed});
          checkPosition();
          break;
          
        case 38:
          Body.setPosition( paddle2.body, {x: 1275, y: paddle2.body.position.y - paddleSpeed});
          checkPosition();
          break;
    }
}
