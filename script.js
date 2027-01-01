let canvas
let tempoUltimoTiro
let tempoJogo = 0;
let ultimoFrame = 0;
let jogoPausado = false;
let x2;
let inimigoSelecionado;
let tempoBarraVida;

var temp;
var fundoTela;
var imgBigy;
var imgSmol;
var imgTresda;
var imgRay;
var imgSpeed;
var imgTracker;
var bala;
var balaInimiga;
var jogador;
var powerUp;
var imgMelhoria;
var imgMuzzle;
var imgPoison
var imgLemeca1;
var imgLemeca11;
var imgLemeca12;
var imgLemeca13;
var imgLemeca111;
var imgLemeca112;
var imgLemeca121;
var imgLemeca122;
var imgLemeca131;
var imgLemeca132;
var imgTiroFishBone;
var imgTiroPoison;
var imgMotherSmol;
var imgFishBones;
var imgFishBones2;
var imgMother;
var imgPrilili;
var imgEscudeiro;
var imgTiroAqua;
var imgAqua;
var imgEscudoEscudeiro;
var imgNevasco;

var somTiro;
var somTiroInimigo;
var derrota;
var vitoria;
var cura;
var hit;
var block;
var spawn;
var lemecaSplit;
var fishBonesHit;
var fishBonesRespawn;
var eliminacao;
var prililiCura;
var shieldDisabled;
var escudeiroBlock;
var nevascoGelo;

var blossom;
var bossFight;

var fonte2;

var player;
var enemies = [];

var shot = [];
var badguysBullets = [];
var orbs = [];
var melhoria = [];

// Munição do jogador
var ammunitionCount;
var maxAmmo;

var lastShot = -3000;
var reloadTime = 2000;

var lives;
var shields;
var gameOver = false;
var venceu = false;
var mobile = false;

var damageEffect = false;
var damageEffectStart = 0;
var score;

let tempo = 0;
let tempoInicio = 0;
var invulneravelAte = 0;

var tela = "menu";
let jogoCarregado = false;
var levelTeste = 10
var level = 10;
var x = 0;
var congelado;
var tempoCongelado;

/*
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if(tela=="jogo"){
      tela="pausa"
    } else {
    ultimoFrame = millis();
    } 
  }
});
*/

async function setup() {
  canvas = createCanvas(600, 700);
  ajustarCanvas();

  fundoTela = await loadImage('assets/back.jpg');
  imgBigy = await loadImage('assets/bigy.png');
  imgSmol = await loadImage('assets/smol.png');
  imgTresda = await loadImage('assets/tresda.png');
  imgRay = await loadImage('assets/ray.png');
  imgSpeed = await loadImage('assets/speed.png');
  imgTracker = await loadImage("assets/tracker.png");
  bala = await loadImage("assets/bala.png");
  balaInimiga = await loadImage("assets/balainimiga.png");
  jogador = await loadImage("assets/jogador.png");
  powerUp = await loadImage("assets/powerup.png");
  imgMelhoria = await loadImage("assets/melhoria.png")
  imgMuzzle = await loadImage("assets/muzzle.png");
  imgPoison = await loadImage("assets/poison.png");
  imgLemeca1 = await loadImage("assets/lemeca1.png");
  imgLemeca11 = await loadImage("assets/lemeca11.png");
  imgLemeca12 = await loadImage("assets/lemeca12.png");
  imgLemeca13 = await loadImage("assets/lemeca13.png");
  imgLemeca111 = await loadImage("assets/lemeca111.png");
  imgLemeca112 = await loadImage("assets/lemeca112.png");
  imgLemeca121 = await loadImage("assets/lemeca121.png");
  imgLemeca122 = await loadImage("assets/lemeca122.png");
  imgLemeca131 = await loadImage("assets/lemeca131.png");
  imgLemeca132 = await loadImage("assets/lemeca132.png");
  imgTiroFishBone = await loadImage("assets/tirofishbones.png");
  imgTiroPoison = await loadImage("assets/tiropoison.png");
  imgMotherSmol = await loadImage("assets/mothersmol.png");
  imgFishBones = await loadImage("assets/fishbones.png");
  imgFishBones2 = await loadImage("assets/fishbones2.png");
  imgMother = await loadImage("assets/mother.png")
  imgPrilili = await loadImage("assets/prilili.png")
  imgEscudeiro = await loadImage("assets/escudeiro.png")
  imgTiroAqua = await loadImage("assets/tiroAqua.png")
  imgAqua = await loadImage("assets/aqua.png")
  imgEscudoEscudeiro = await loadImage("assets/escudoescudeiro.png")
  imgNevasco = await loadImage("assets/imgnevasco.png")

  somTiro = await loadSound('assets/somtiro.mp3');
  somTiroInimigo = await loadSound('assets/somtiroinimigo.mp3');
  derrota = createAudio('assets/derrota.wav');
  vitoria = createAudio('assets/vitória.wav');
  cura = createAudio('assets/cura.wav')
  golpeado = createAudio('assets/hit.wav')
  spawn = createAudio('assets/spawn.wav')
  block = createAudio('assets/block.wav')
  lemecaSplit = await loadSound('assets/lemecasplit.wav')
  fishBonesHit = await loadSound('assets/fishbonehit.wav')
  fishBonesRespawn = await loadSound('assets/fishbonesrespawn.wav')
  eliminacao = await loadSound('assets/elimination.wav')
  prililiCura = await loadSound('assets/prililicura.wav')
  shieldDisabled = await loadSound('assets/shielddisabled.wav')
  escudeiroBlock = await loadSound('assets/escudeiroblock.wav')
  nevascoGelo = await loadSound('assets/nevascogelo.mp3')
  
  
  blossom = createAudio('assets/musga/blossom.wav')
  bossFight = createAudio('assets/musga/boss battle.wav')

  derrota.volume(0.1);
  vitoria.volume(0.1);
  cura.volume(0.08);
  golpeado.volume(0.02);
  blossom.volume(0.15)

  fonte = await loadFont("assets/Daydream.otf");
  fonte2 = await loadFont("assets/Pixel Emulator.otf")

  jogoCarregado = true;
}

function criarLevel(){
  inimigoSelecionado = null;
  tempoBarraVida = 0;
  blossom.play();
  blossom.loop();
  blossom.volume(0.15);
  tempoJogo = int((tempoJogo-tempoInicio) / 1000)
  player = new Nave(300, 650, 'red', jogador);
  tempoInicio = millis()
  enemies = [];
  shot = [];
  badguysBullets = [];
  orbs = [];
  melhoria = [];
  maxAmmo = 4;
  ammunitionCount = 4;
  lives = 3;
  shields = 0;
  score = 0;
  tempoUltimoTiro = 0;
  invulneravelAte = 0;
  damageEffectStart = 0;
  damageeffect = false;
  congelado = 1;
  tempoCongelado = 0;

  if(level==1){
    // TRACKERS
    y=-30
    for (let i = 0; i < 6; i++) {
      enemies.push(new Tracker(10 + i * 95, y));
      y = -30 + random(0, 20);
    }

    //BIGY
    let x = random(10, 40);
    y=350
    for (let i = 0; i < 4; i++) {
      enemies.push(new Bigy(x, y));
      x += random(150, 250);
      y = 350 + random(0, 20);
    }

    //SMOL
    x = random(10, 70);
    y= 300
    for (let i = 0; i < 6; i++) {
      enemies.push(new Smol(x, y));
      x += random(75, 130);
      y = 300 + random(0, 20);
    }

    //TRESDA
    x = random(10, 30);
    y = 230;
    for (let i = 0; i < 6; i++) {
      enemies.push(new Tresda(x, y));
      x += random(75, 130);
      y = 230 + random(0, 20);
    }

    //RAY
    x = random(10, 30);
    y = 160;
    for (let i = 0; i < 6; i++) {
      enemies.push(new Ray(x, y));
      x += random(75, 130);
      y = 160 + random(0, 20);
    }

    //SPEED
    x = random(10, 30);
    y = 90;
    for (let i = 0; i < 6; i++) {
      enemies.push(new Speed(x, y));
      x += random(75, 130);
      y = 90 + random(0, 20);
    }
  }
  else if(level==2){
    x = random(10, 30);
    y = 90;
    for (let i = 0; i < 6; i++) {
      enemies.push(new muzzle(x, y));
      x += random(85, 110);
      y = 90 + random(0, 20);
    }
    y=-30
    for (let i = 0; i < 6; i++) {
      enemies.push(new Tracker(10 + i * 95, y));
      y = -30 + random(0, 20);
    }
    
    x = random(10, 70);
    for (let i = 0; i < 6; i++) {
      y = 240 + random(0, 20);
      enemies.push(new Smol(x, y, 1));
      x += random(75, 130);
    }
    x = random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 280 + random(0, 20);
      enemies.push(new Tresda(x, y, -1));
      x += random(75, 130);
    }
    x = random(10, 30);
    y = 160;
    for (let i = 0; i < 6; i++) {
      enemies.push(new Ray(x, y));
      x += random(75, 130);
      y = 160 + random(0, 20);
    }
    x = random(10, 40);
    for (let i = 0; i < 4; i++) {
      y = 350 + random(0, 20);
      enemies.push(new Bigy(x, y));
      x += random(150, 250);
    }
  }
  else if(level==3){
    x = random(10, 30);
    y = 90;
    for (let i = 0; i < 6; i++) {
      enemies.push(new muzzle(x, y));
      x += random(85, 110);
      y = 90 + random(0, 20);
    }
    x = random(0, 600);
    y = 350 + random(0, 20);
    enemies.push(new Lemeca(x, y, '1', -1));

    x = random(0, 600);
    y = 250 + random(0, 20);
    enemies.push(new Lemeca(x, y, '1', 1));

    x = random(10, 30);
    y=-30
    for (let i = 0; i < 6; i++) {
      enemies.push(new Tracker(x, y));
      y = -30 + random(0, 20);
      x += random(75, 130);
    }

    y=-60
    x = random(10, 30);
    for (let i = 0; i < 6; i++) {
      enemies.push(new Tracker(x, y));
      y = -60 + random(0, 20);
      x += random(75, 130);
    }

    x = random(10, 30);
    y = 160;
    for (let i = 0; i < 6; i++) {
      enemies.push(new Speed(x, y, -1));
      x += random(75, 130);
      y = 160 + random(0, 20);
    }
  }
  else if(level==4){
    x = random(1, 519);
    y = 90 + random(0, 20);
    enemies.push(new Mother(x, y));

    x = random(10, 70);
    for (let i = 0; i < 6; i++) {
      y = 230 + random(0, 20);
      enemies.push(new Smol(x, y, 1));
      x += random(75, 130);
    }
    x = random(10, 70);
    for (let i = 0; i < 6; i++) {
      y = 270 + random(0, 20);
      enemies.push(new Smol(x, y));
      x += random(75, 130);
    }
    x = random(10, 70);
    for (let i = 0; i < 6; i++) {
      y = 310 + random(0, 20);
      enemies.push(new Smol(x, y, 1));
      x += random(75, 130);
    }
    x = random(0, 600);
    y = 350 + random(0, 20);
    enemies.push(new Lemeca(x, y, '1', 1));

    x = random(0, 600);
    y = 350 + random(0, 20);
    enemies.push(new Lemeca(x, y, '1', -1));
  }

  else if(level==5){
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 160 + random(0, 20);
      enemies.push(new Poison(x, y));
      x += random(75, 130);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 100 + random(0, 20);
      enemies.push(new Ray(x, y, 1));
      x += random(75, 130);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 40 + random(0, 20);
      enemies.push(new muzzle(x, y));
      x += random(75, 110);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 220 + random(0, 20);
      enemies.push(new Ray(x, y, 1));
      x += random(75, 130);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 280 + random(0, 20);
      enemies.push(new Poison(x, y));
      x += random(75, 130);
    }
    x = random(10, 40);
    for (let i = 0; i < 4; i++) {
      y = 350 + random(0, 20);
      enemies.push(new Bigy(x, y));
      x += random(150, 250);
    }
  }

  else if(level==6){
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 340 + random(0, 20);
      enemies.push(new FishBones(x, y, 1));
      x += random(75, 125);
    }
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 280 + random(0, 20);
      enemies.push(new FishBones(x, y));
      x += random(75, 125);
    }
    x=random(0, 519);
    y = 60 + random(0, 20);
    enemies.push(new Lemeca(x, y));
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 160 + random(0, 20);
      enemies.push(new FishBones(x, y));
      x += random(75, 125);
    }
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 220 + random(0, 20);
      enemies.push(new FishBones(x, y, 1));
      x += random(75, 125);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = -30 + random(0, 20);
      enemies.push(new Tracker(x, y));
      x += random(75, 130);
    }
  }
  else if(level==7){
    x = random(1, 519);
    y = 60 + random(0, 20);
    enemies.push(new Mother(x, y));
    x = random(1, 519);
    y = 60 + random(0, 20);
    enemies.push(new Mother(x, y, 1));
    x = random(10, 40);
    for (let i = 0; i < 4; i++) {
      y = 350 + random(0, 20);
      enemies.push(new Bigy(x, y));
      x += random(150, 250);
    }
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 280 + random(0, 20);
      enemies.push(new FishBones(x, y));
      x += random(75, 125);
    }
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 160 + random(0, 20);
      enemies.push(new muzzle(x, y, 1));
      x += random(75, 110);
    }
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 220 + random(0, 20);
      enemies.push(new Poison(x, y, 1));
      x += random(75, 125);
    }
  }

  else if(level==8){
    x = random(0, 600);
    y = 350 + random(0, 20);
    enemies.push(new Lemeca(x, y, '1', -1));

    x = random(10, 40);
    for (let i = 0; i < 4; i++) {
      y = 240 + random(0, 50);
      enemies.push(new Bigy(x, y));
      x += random(60, 80);
      y = 240 + random(0, 50);
      enemies.push(new Bigy(x, y,-1));
      x += random(60, 80);
    }

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 140 + random(0, 20);
      enemies.push(new FishBones(x, y, 1));
      x += random(75, 125);
    }
    x = random(10, 70);
    for (let i = 0; i < 6; i++) {
      y = 200 + random(0, 20);
      enemies.push(new Prilili(x, y, -1));
      x += random(75, 130);
    }
    x= random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = -30 + random(0, 20);
      enemies.push(new Tracker(x, y));
      x += random(75, 130);
    }
  }

  else if(level==9){
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y =110 + random(0, 30);
      enemies.push(new Aqua(x, y, 1));
      x += random(75, 125);
    }

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y =170 + random(0, 30);
      enemies.push(new Tresda(x, y, -1));
      x += random(75, 125);
    }

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y =40 + random(0, 30);
      enemies.push(new Speed(x, y, -1));
      x += random(75, 125);
    }

    x = random(10, 70);
    x2 = random(10,70);
    for (let i = 0; i < 6; i++) {
      y = 250 + random(0, 20);
      enemies.push(new Prilili(x, y, -1));
      x += random(75, 130);
      y = 250 + random(0, 20);
      enemies.push(new Prilili(x2, y, 1));
      x2 += random(75,130)
    }

    enemies.push(new Escudo(0, 300))
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y =380 + random(0, 30);
      enemies.push(new Escudeiro(x, y, 1));
      x += random(75, 125);
    }
  } else if(level==10){
    x = random(1, 519);
    y = 40 + random(0, 20);
    enemies.push(new Mother(x, y, 1));

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 120 + random(0, 30);
      enemies.push(new Aqua(x, y, 1));
      x += random(75, 125);
    }

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 180 + random(0, 30);
      enemies.push(new Poison(x, y, -1));
      x += random(75, 125);
    }

    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y = 220 + random(0, 30);
      enemies.push(new Aqua(x, y, 1));
      x += random(75, 125);
    }

    temp =random(0.19,0.21);
    for (let i = 0; i < 4; i++) {
      x = random(0,520);;
      y = 350 + random(0, 20);
      enemies.push(new Nevasco(x, y, temp));
      temp+=random(0.07, 0.14)
    }

    enemies.push(new Escudo(0, 260))
    x=random(10, 30);
    for (let i = 0; i < 6; i++) {
      y =320 + random(0, 30);
      enemies.push(new Escudeiro(x, y, -1));
      x += random(75, 125);
    }
  }
}

function draw() {
  background(fundoTela);
  if (!jogoPausado) {
    let agora = millis();
    tempoJogo += agora - ultimoFrame;
    ultimoFrame = agora;
  } else {
    ultimoFrame = millis();
  }
  if (mobile && !venceu && !gameOver && touches.length > 0) {
    let ultimoToque = touches[touches.length - 1];
    let velocidade = 5*congelado;
    if (ultimoToque.x < player.xNave - velocidade) {
      player.xNave -= velocidade;
    } 
    else if (ultimoToque.x > player.xNave + velocidade) {
      player.xNave += velocidade;
    } 
    else {
      player.xNave = ultimoToque.x;
    }
  }
  if (mobile && !venceu && !gameOver && ammunitionCount > 0 &&
    tempoJogo - tempoUltimoTiro >= 150) {
    somTiro.rate(random(0.9, 1.2));
    somTiro.play();
    let b = new Bullet(
      player.xNave + 10,
      player.yNave,
      0,
      -1,
      'white',
      bala,
      16,
      16
    );
    shot.push(b);
    ammunitionCount--;
    tempoUltimoTiro = tempoJogo;
    if (ammunitionCount === 0) {
      lastShot = tempoJogo;
    }
  }
  textFont(fonte)
  if (gameOver) {
    ammunitionCount = 0;
    golpeado.stop();
    fill(255, 0, 0, 80);
    rect(0, 0, width, height);
    fill('red');
    textSize(25);
    textAlign(CENTER, CENTER);

    text('GAME OVER', width / 2, height / 2);

    textSize(20);
    fill('white');
    textFont(fonte2)
    if(mobile){
      text('Aperte na tela para recomeçar', width / 2, height / 2 + 50)
    }
    else{
      text('Aperte "R" para recomeçar', width / 2, height / 2 + 50);
    }
    return;
  }

  tempo = int((millis() - tempoInicio) / 1000);
  if (venceu) {
    ammunitionCount
    golpeado.stop();
    eliminacao.stop();
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    fill('#0094f0');
    textSize(25);
    textAlign(CENTER, CENTER);
    text('Voce venceu', width / 2, height / 2);
    textFont(fonte2)
    textSize(20);
    fill('white');
    text('Pontuação: ' + score, width / 2, height / 2 + 50);
    if(mobile){
      text('Aperte na tela para ir ao\npróximo level', width / 2, height / 2 + 290)
    }
    else{
      text('Aperte "R" para recomeçar', width / 2, height / 2 + 290);
      text('Aperte "Z" para ir ao próximo level', width / 2, height / 2 + 320);
    }
    return;
  }
  
  if(tela=="pausa"){
    fill('white')
    textSize(25);
    textAlign(CENTER, CENTER);
    text('Pausado', width / 2, height / 2);
  }
  if(tela =="menu"){
    fill(0, 0, 0, 150);
    rect(0, 0, width, height);
    fill('purple');
    textSize(25);
    textAlign(CENTER, CENTER);

    text('Moon-Cat Invaders', width / 2, height / 2);

    textSize(20);
    fill('white');
    textFont(fonte2)
    text('Aperte espaço para jogar', width / 2, height / 2 + 300);
    return;
  }
  
  if(tela=="jogo"){
    // Jogador
    if (tempoJogo >= invulneravelAte || frameCount % 10 < 7) {
      player.show();
    }

    // Inimigos
    drawEnemies();

    updateEnemyShooting();

    drawOrbs();
    orbCollision();
    removeOrbs();

    drawMelhoria();
    melhoriaCollision();
    removeMelhoria();

    gameControls();
    trackerCollision();
    drawBullets();
    collision();
    removeBullets();
    reloadWeapon();
    drawBadGuysBullets();
    playerCollision();
    drawDamageEffect();
    removeBadGuysBullets();

    congelou();

    fill('white');
    textSize(20);
    textAlign(RIGHT);
    textFont(fonte2)
    text((tempoJogo/1000).toFixed(0) + ' ◷', 580, 35);
    text(score + ' ✦︎', 580, 62);
    text('level: '+level, 580, 89);
    textAlign(LEFT);
    textSize(30);
    text('❤︎'.repeat(lives) + '⛊'.repeat(shields), 20, 42);
    textSize(66);
    if (ammunitionCount > 0) {
      text('⁍'.repeat(ammunitionCount), 20, 72);
    } else {
      textSize(20);
      text('Recarregando...', 20, 75);
    }
    if(enemies.length === 0 && !venceu && !gameOver){
      venceu = true;
      vitoria.play();
      blossom.volume(0.1);
    }
    if (
      inimigoSelecionado !== null &&
      tempoJogo < tempoBarraVida
    ) {
      mostrarVidaInimigo(inimigoSelecionado);
    }
  }
}

//mobile
function mousePressed() {
  userStartAudio();
  if (mouseY<100){
    if(level<levelTeste){
      level++;
      criarLevel();
    }else{
      level=1;
      criarLevel();
    }
  }
  if (tela=="menu" && mouseY<500){
    mobile = true;
    criarLevel()
    tempo = int((millis() - tempoInicio) / 1000);
    tela = "jogo";
  }
  if(mobile){
    if(venceu && mouseY<500){
      level++;
      if (level>levelTeste) {
        level = 1;
      }
      criarLevel();
      venceu = false;
    }
    if(gameOver && mouseY<500){
      gameOver = false;
      criarLevel();
      melhoria = []
      orbs = []
      score = 0;
      ammunitionCount = 4;
      maxAmmo = 4;
      gameOver = false;
      venceu = false;
      invulneravelAte = tempoJogo + 1000
      lives = 3;
    }
  }
}

//espaço
function keyPressed() {
    userStartAudio();
  if (keyCode === 32 && tela == "menu") {
    criarLevel()
    tempo = int((millis() - tempoInicio) / 1000);
    tela = "jogo";
  }
  else if (keyCode === 32 && !venceu && !gameOver && tela!="pausa") {
    if (ammunitionCount > 0) {
      somTiro.rate(random(0.9, 1.2));
      somTiro.play();
      let b = new Bullet(
        player.xNave + 10,
        player.yNave,
        0,
        -1,
        'white',
        bala,
        16,
        16
      );

      shot.push(b);

      ammunitionCount--;

      if (ammunitionCount === 0) {
        lastShot = tempoJogo;
      }
    }
  }
  //reiniciar
  if (keyCode === 82) {
    venceu = false;
    gameOver = false;
    jogoCarregado = false;
    criarLevel();
    melhoria = []
    orbs = []
    score = 0;
    ammunitionCount = 4;
    maxAmmo = 4;
    gameOver = false;
    venceu = false;
    lives = 3;
  }

  //Pausar
  if (keyCode === 80 || keyCode == 77) {
    if(tela == "pausa"){
      blossom.volume(0.15);
      tela = "jogo";
      jogoPausado = false;
      ultimoFrame = millis();
    } else{
      blossom.volume(0.1);
      tela = "pausa";
      jogoPausado = true;
    }
  }

  //próximo level (z)
  if (venceu && keyCode === 90) {
    level++;
    if (level > levelTeste) {
      level = 1;
    }
    criarLevel();
    venceu = false;
  }

  //pular level (x)
  if(keyCode === 88){
    venceu = false;
    gameOver = false;
    level++;
    if (level > levelTeste) {
      level = 1;
    }
    criarLevel();
  }
}
//movimento
function gameControls() {
  if ((keyIsDown(RIGHT_ARROW) || keyIsDown('d') || keyIsDown('D')) && player.xNave < 580) {
    player.xNave += 3*congelado;
  }

  if ((keyIsDown(LEFT_ARROW) || keyIsDown('a') || keyIsDown('A')) && player.xNave > 0) {
    player.xNave -= 3*congelado;
  }
}

// TIROS DO JOGADOR

function drawBullets() {
  for (let i = 0; i < shot.length; i++) {
    shot[i].show();

    shot[i].automove(4);
  }
}

function removeBullets() {
  for (let i = shot.length - 1; i >= 0; i--) {
    if (shot[i].y < -5) {
      shot.splice(i, 1);
    }
  }
}

// RECARGA DO JOGADOR

function reloadWeapon() {
  if (ammunitionCount === 0) {
    if (tempoJogo - lastShot >= reloadTime) {
      ammunitionCount = maxAmmo;
    }
  }
}

// TIROS DO INIMIGO


function badGuyShot(enemy) {
  if (enemy instanceof Poison || enemy instanceof FishBones ||
    enemy instanceof muzzle || enemy instanceof Aqua || enemy instanceof Speed) {
    let tiro = enemy.criarTiro();

    if (tiro) {
      badguysBullets.push(tiro);
    }
  }else {
    // Disparo normal dos outros inimigos
    somTiroInimigo.play()
    somTiroInimigo.rate(random(0.8, 1.5));
    badguysBullets.push(
      new Bullet(
        enemy.xNave + enemy.w / 2,
        enemy.yNave + enemy.h,
        0,
        1,
        'orange',
        balaInimiga
      )
    );
  }

  // Define o próximo tiro desse inimigo
  enemy.nextShot = tempoJogo + random(6000, 10000) * enemy.intervaloTiro;
}


function drawBadGuysBullets() {
  for (let i = 0; i < badguysBullets.length; i++) {
    badguysBullets[i].show();

    badguysBullets[i].automove(4);
  }
}

function removeBadGuysBullets() {
  for (let i = badguysBullets.length - 1; i >= 0; i--) {
    if (badguysBullets[i].y > height + 10) {
      badguysBullets.splice(i, 1);
    }
  }
}


function collision() {
  for (let i = shot.length - 1; i >= 0; i--) {
    for (let j = enemies.length - 1; j >= 0; j--) {
      if (enemies[j].vida < 1) {
        continue;
      }

      let hit = collideRectCircle(
        enemies[j].xNave,
        enemies[j].yNave,
        enemies[j].w,
        enemies[j].h,
        shot[i].x,
        shot[i].y,
        5
      );

      if (hit) {
        enemies[j].vida--;
        inimigoSelecionado = enemies[j];
        tempoBarraVida = tempoJogo + 6000;
        shot.splice(i, 1);

        if (enemies[j] instanceof Escudo){
          escudeiroBlock.play();
          escudeiroBlock.rate(random(0.5,1))
        }

        if (enemies[j].vida <1) {

          if (enemies[j] instanceof Lemeca) {
            dividirLemeca(enemies[j]);
          }
 
          // Chance de dropar orbe
          if (random() < 0.04) {
            orbs.push(new Orb(
              enemies[j].xNave + enemies[j].w / 2,
              enemies[j].yNave + enemies[j].h / 2,
              powerUp
            ));
          }
          else if (random() < 0.04) {
            melhoria.push(new Melhoria(
              enemies[j].xNave + enemies[j].w / 2,
              enemies[j].yNave + enemies[j].h / 2,
              imgMelhoria
            ));
          }

          score += calcularPontos(enemies[j]);
          if (enemies[j] instanceof FishBones) { 
            fishBonesHit.rate(random(0.5, 1.0));
            fishBonesHit.play();
            enemies[j].incapacitado();
        }
        else {
          let ehLemecaSemSom = (enemies[j] instanceof Lemeca) && ["1", "11", "12", "13"].includes(enemies[j].estagio);
          if (!ehLemecaSemSom) {
            eliminacao.rate(random(0.6, 1.2));
            eliminacao.play();
          }
          if (enemies[j] instanceof Escudeiro){
            enemies.splice(j, 1);
            limparEscudo();
            break
          } else{
            enemies.splice(j, 1);
            limparFishBones();
          }
        }
      }

        break;
      }
    }
  }
}

function playerCollision() {
  for (let i = badguysBullets.length - 1; i >= 0; i--) {

    let bullet = badguysBullets[i];

    let hit = collideRectRect(
      player.xNave,
      player.yNave,
      20,
      20,

      // Posição e dimensões da bala
      bullet.x - bullet.w / 2,
      bullet.y - bullet.h / 2,
      bullet.w,
      bullet.h
    );

    if (hit) {
      if (tempoJogo >= invulneravelAte) {
        if(shields > 0){
          block.play();
          block.elt.preservesPitch = false;
          block.speed(random(0.8, 1.2));
          if (bullet.dano >= shields){
            shields = 0;
          }
          else{
            shields-= bullet.dano;
          }
        }
        else{
          golpeado.play();
          golpeado.elt.preservesPitch = false;
          golpeado.speed(random(0.9, 1.2));
          if (bullet.dano >= lives){
            lives = 0;
          }
          else{
            lives-= bullet.dano;
          }
          score -= 400*bullet.dano;
        }
        damageEffect = true;
        damageEffectStart = tempoJogo;

        invulneravelAte = tempoJogo + 1000;
      }

      badguysBullets.splice(i, 1);

      if (lives <= 0) {
        derrota.play();
        blossom.volume(0.1)
        gameOver = true;
      }
    }
  }
}


function drawDamageEffect() {
  if (damageEffect) {
    fill(255, 0, 0, 80);
    rect(0, 0, width, height);

    if (tempoJogo - damageEffectStart >= 400) {
      damageEffect = false;
    }
  }
}

function drawEnemies() {
  for (let i = 0; i < enemies.length; i++) {
    enemies[i].show();
    enemies[i].automove(1, width);
    enemies[i].incapacitado();
    enemies[i].pulsoCurativo(enemies);
    enemies[i].showPulso();
  }
}

function updateEnemyShooting() {
  for (let i = 0; i < enemies.length; i++) {
    if (tempoJogo >= enemies[i].nextShot) {
      badGuyShot(enemies[i]);
    }
  }
}

function trackerCollision() {
  for (let i = enemies.length - 1; i >= 0; i--) {
    if (
      enemies[i] instanceof Tracker ||
      enemies[i] instanceof MotherSmol ||
      enemies[i] instanceof Nevasco
    ) {
      let inimigo = enemies[i];

      let largura = inimigo.w;
      let altura = inimigo.h;
      let xColisao = inimigo.xNave;
      let yColisao = inimigo.yNave;

      if (inimigo instanceof Nevasco) {
        largura *= 2;
        altura *= 2;
        xColisao -= inimigo.w / 2;
        yColisao -= inimigo.h / 2;
      }
      if (collideRectRect(
        xColisao,
        yColisao,
        largura,
        altura,
        player.xNave,
        player.yNave,
        20,
        20
      )) {
        if (tempoJogo >= invulneravelAte && enemies[i].dano > 0) {
          if(shields > 0){
            block.play();
            block.elt.preservesPitch = false;
            block.speed(random(0.8, 1.2));
            shields--;
          }
          else{
            golpeado.play();
            golpeado.elt.preservesPitch = false;
            golpeado.speed(random(0.9, 1.2));
            lives--;
            score -= 400;
          }
          score += calcularPontos(enemies[i]);
          damageEffect = true;
          damageEffectStart = tempoJogo;
          invulneravelAte = tempoJogo + 1000;
          enemies.splice(i, 1);
          if (lives <= 0){
            gameOver = true;
            blossom.volume(0.1);
            derrota.play();
          }
        } if(enemies[i] instanceof Nevasco){
          score += calcularPontos(enemies[i]);
          tempoCongelado = tempoJogo + 5000;
          enemies.splice(i, 1);
          nevascoGelo.play()
          nevascoGelo.rate(random (0.5,1.5))
        }
      }
    }
  }
}

function drawOrbs() {
  for (let i = 0; i < orbs.length; i++) {
    orbs[i].automove();
    orbs[i].show();
  }
}

function orbCollision() {
  for (let i = orbs.length - 1; i >= 0; i--) {

    if (collideRectCircle(
      player.xNave,
      player.yNave,
      20,
      20,
      orbs[i].x,
      orbs[i].y,
      orbs[i].r * 2
    )) {
      shields++;
      cura.play();
      cura.elt.preservesPitch = false;
      cura.speed(random(0.7, 1.2)); 
      orbs.splice(i, 1);
    }
  }
}

function removeOrbs() {
  for (let i = orbs.length - 1; i >= 0; i--) {
    if (orbs[i].y > height + orbs[i].r) {
      orbs.splice(i, 1);
    }
  }
}

function drawMelhoria() {
  for (let i = 0; i < melhoria.length; i++) {
    melhoria[i].automove();
    melhoria[i].show();
  }
}

function melhoriaCollision() {
  for (let i = melhoria.length - 1; i >= 0; i--) {

    if (collideRectCircle(
      player.xNave,
      player.yNave,
      20,
      20,
      melhoria[i].x,
      melhoria[i].y,
      melhoria[i].r * 2
    )) {
      ammunitionCount += 10;
      cura.play();
      cura.elt.preservesPitch = false;
      cura.speed(random(0.7, 1.2)); 
      melhoria.splice(i, 1);
    }
  }
}

function removeMelhoria() {
  for (let i = melhoria.length - 1; i >= 0; i--) {
    if (melhoria[i].y > height + melhoria[i].r) {
      melhoria.splice(i, 1);
    }
  }
}




function dividirLemeca(lemeca) {
  let divisao = {
    "1": ["11", "12", "13"],
    "11": ["111", "112"],
    "12": ["121", "122"],
    "13": ["131", "132"]
  };

  let filhos = divisao[lemeca.estagio];

  if (!filhos) return;

  let posicoesX;
  let posicoesY;

  if (lemeca.estagio === "1") {
    posicoesX = [
      lemeca.xNave - random(100, 250), // Esquerda
      lemeca.xNave,             // Centro
      lemeca.xNave + random(100, 250)  // Direita
    ];
    posicoesY = [
      lemeca.yNave + random(0, 50),
      lemeca.yNave + random(0, 50),
      lemeca.yNave + random(0, 50)
    ];
  } 
  else {
    posicoesX = [
      lemeca.xNave - random(40, 90), // Esquerda
      lemeca.xNave + random(40, 90)  // Direita
    ];
    posicoesY = [
      lemeca.yNave + random(0, 50),
      lemeca.yNave + random(0, 50)
    ];
  }

  // Cria os descendentes
  for (let i = 0; i < filhos.length; i++) {
    enemies.push(
    new Lemeca(
      posicoesX[i],
      posicoesY[i],
      filhos[i],
      lemeca.direcao
      )
      );
  }
  lemecaSplit.play();
  lemecaSplit.rate(random(0.6, 1.0));
}

function calcularPontos(inimigo) {
  if (inimigo instanceof Bigy || inimigo instanceof Nevasco) {
    return 150;
  }

  else if(inimigo instanceof Mother){
    return 600;
  }

  else if (inimigo instanceof Lemeca) {
    if (inimigo.estagio === "1") {
      return 150;
    }
    if (["11", "12", "13"].includes(inimigo.estagio)) {
      return 70;
    }
    if (["111", "112", "121", "122", "131", "132"].includes(inimigo.estagio)) {
      return 40;
    }
  }

  else if(inimigo instanceof FishBones || inimigo instanceof MotherSmol){
    return 0;
  }

  return 100;
}

function ajustarCanvas() {
  let escala = min(
    windowWidth / 600,
    windowHeight / 700
  );

  canvas.elt.style.width = `${600 * escala}px`;
  canvas.elt.style.height = `${700 * escala}px`;
}

function windowResized() {
  ajustarCanvas();
}

function limparFishBones() {
  let sobrouOutroInimigo = enemies.some(e => !(e instanceof FishBones));
  if (sobrouOutroInimigo) {
    return;
  }
  for (let i = enemies.length - 1; i >= 0; i--) {
    score += 100;
    enemies.splice(i, 1);
  }
}

function limparEscudo() {
  let sobrouEscudeiro = enemies.some(e => e instanceof Escudeiro);
  if (sobrouEscudeiro) {
    return;
  }
  for (let i = enemies.length - 1; i >= 0; i--) {
    if (enemies[i] instanceof Escudo) {
      enemies.splice(i, 1);
    }
  }
  shieldDisabled.play()
  shieldDisabled.rate(0.8,1)
}

function congelou(){
  if (tempoCongelado >= tempoJogo){
    congelado = 0.35
  }
  else{
    congelado = 1
  }
}

function mostrarVidaInimigo(inimigo) {
  let x = 20;
  let y = 116;

  let largura = 190;
  let altura = 15;

  let divisao = largura / inimigo.vidaMaxima;

  push();

  fill(255);
  noStroke();
  textSize(18);
  textAlign(LEFT, BOTTOM);
  text(inimigo.nome, x, y - 10);
  fill(60);
  rect(x,y, largura, altura);
  if(inimigo.vida<inimigo.vidaMaxima){
    fill(255);
    rect(x, y, (largura/inimigo.vidaMaxima*inimigo.vida), altura);
  } else{
    fill("#ce17f3");
    rect(x,y, largura, altura);
  }
  pop();
}