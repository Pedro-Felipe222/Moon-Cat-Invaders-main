class Inimigo extends Nave {
  #vida;
  #velocidade;
  #intervaloTiro;
  #direcao;
  #nextShot;

  constructor(x, y, cor, l, a, vida, velocidade, intervaloTiro, imagem, escala = 1, direcao = 1, yInicial=y, nome= "inimigo") {
    super(x, y, cor, imagem);

    this.w = l;
    this.h = a;

    this.#vida = vida;
    this.#velocidade = velocidade;
    this.#intervaloTiro = intervaloTiro;

    this.imgW = l * escala;
    this.imgH = a * escala;
    this.#direcao = direcao;

    this.#nextShot = tempoJogo + random(1000, 7000) * intervaloTiro;
    this.yInicial = yInicial;
    this.dano = 1;
    this.vidaMaxima=vida;
    this.nome=nome;
  }

  get vida() { return this.#vida; }
  get velocidade() { return this.#velocidade; }
  get intervaloTiro() { return this.#intervaloTiro; }
  get direcao() { return this.#direcao; }
  get nextShot() { return this.#nextShot; }

  set vida(valor) { this.#vida = valor; }
  set velocidade(valor) { this.#velocidade = valor; }
  set intervaloTiro(valor) { this.#intervaloTiro = valor; }
  set direcao(valor) { this.#direcao = valor; }
  set nextShot(valor) { this.#nextShot = valor; }

  show() {
    image(
      this.imagem,
      this.xNave - (this.imgW - this.w) / 2,
      this.yNave - (this.imgH - this.h) / 2,
      this.imgW,
      this.imgH
    );
  }

  automove(speed, limit) {
    this.xNave += speed * this.velocidade * this.direcao;

    if (this.direcao == 1 && this.xNave > limit + 10) {
      this.xNave = -this.w;
    }

    if (this.direcao == -1 && this.xNave < -this.w - 10) {
      this.xNave = limit;
    }
  }
  pulsoCurativo(enemies) {}

  showPulso() {}

  incapacitado() {}
}

class Bigy extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, 'pink', 80, 80, 4, 1, 0.9, imgBigy, 1.5, direcao, y, "Bigy");
  }
}

class Smol extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'purple', 15, 15, 1, random(0.9,1.1), 1.5, imgSmol, 2.7, direcao, y, "Smol");
  }
}

class Tresda extends Inimigo {
  constructor(x, y, direcao = "1") {
    super(x, y, 'white', 40, 40, 2, random(0.9,1.1), 1, imgTresda, 1.5, direcao, y, "Crepuscular");
  }
}

class Ray extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'red', 40, 40, 1, random(0.4,0.6), 0.3, imgRay, 1.5, direcao, y, "Ray");
  }
}

class Speed extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, '#27ff0a', 40, 40, 1, random(2.9,3.1), 1.5, imgSpeed, 1.5, direcao, y, "Speed");
  }
  criarTiro() {
    somTiroInimigo.play()
    somTiroInimigo.rate(random(0.8, 1.5));
    return new Bullet(
      this.xNave + this.w / 2,
      this.yNave + this.h,
      0,
      1.5,
      'purple',
      balaInimiga,
      16,
      16
    );
  }
}


class Tracker extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, "#f97901", 40, 40, 2, random(0.2,0.3), 999999, imgTracker, 1.5, direcao, y, "Tracker");
    this.dano=1;
  }

  automove() {
    let centroX = this.xNave + this.w / 2;
    let centroY = this.yNave + this.h / 2;
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;
    let dx = jogadorX - centroX;
    let dy = jogadorY - centroY;
    let distancia = sqrt(dx * dx + dy * dy);
    if (distancia > 0) {
      this.xNave += (dx / distancia) * this.velocidade;
      this.yNave += (dy / distancia) * this.velocidade;
    }
  }
}

class muzzle extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, '#ff0000', 40, 40, 2, 0, 1, imgMuzzle, 1.5, direcao, y, "Muzzle");
  }

  criarTiro() {
    somTiroInimigo.play()
    somTiroInimigo.rate(random(0.8, 1.5));
    let muzzleX = this.xNave + this.w / 2;
    let muzzleY = this.yNave + this.h;
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;

    let dx = jogadorX - muzzleX;
    let dy = jogadorY - muzzleY;

    let distancia = sqrt(dx * dx + dy * dy);

    let direcaoX = dx / distancia;
    let direcaoY = dy / distancia;

    return new Bullet(
      muzzleX,
      muzzleY,
      direcaoX,
      direcaoY,
      'orange',
      balaInimiga,
      16,
      16
    );
  }
}

class Lemeca extends Inimigo {
  constructor(x, y, estagio = "1", direcao = 1) {
    let config = {
      "1": {
        w: 80,
        h: 80,
        vida: 4,
        velocidade: random(0.9,1.1),
        intervaloTiro: 0.2,
        imagem: imgLemeca1
      },

      "11": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: random(1.9,2.1),
        intervaloTiro: 0.4,
        imagem: imgLemeca11
      },

      "12": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: random(1.9,2.1),
        intervaloTiro: 0.4,
        imagem: imgLemeca12
      },

      "13": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: random(1.9,2.1),
        intervaloTiro: 0.4,
        imagem: imgLemeca13
      },

      "111": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca111
      },

      "112": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca112
      },

      "121": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca121
      },
      "122": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca122
      },
      "131": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca131
      },
      "132": {
        w: 15,
        h: 15,
        vida: 1,
        velocidade: random(2.9,3.1),
        intervaloTiro: 1,
        imagem: imgLemeca132
      }
    };

    let dados = config[estagio];
    let escala = 1.5;
    if (["111", "112", "121", "122", "131", "132"].includes(estagio)) {
      escala = 2.7;
    }

    super(
      x, y, 'pink',
      dados.w, dados.h,
      dados.vida, dados.velocidade,
      dados.intervaloTiro, dados.imagem, 
      escala, direcao, y, "Lemeca"
    );

    this.estagio = estagio;
  }
}

class Mother extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, "pink", 80, 80, 8, random(0.9,1.1), 9999, imgMother, 1.5, direcao, y, "Mother Schip");
    this.proximoSmol = tempoJogo + random(3000, 6000);
  }

  automove() {
    this.xNave += this.velocidade * this.direcao;
    if (this.xNave <= 0 || this.xNave + this.w >= 600) {
      this.direcao *= -1;
    }
    if (tempoJogo >= this.proximoSmol) {
      enemies.push(new MotherSmol(
        this.xNave + this.w / 2,
        this.yNave + this.h + 30
      ));
      this.proximoSmol = tempoJogo + random(14000, 18000);
      spawn.play();
      spawn.speed(random(0.6, 1));
      spawn.elt.preservesPitch = false;
    }
  }
}

class MotherSmol extends Smol {
  constructor(x, y) {
    super(x, y);
    this.velocidade = random(0.6,0.8);
    this.imagem = imgMotherSmol;
  }

  automove() {
    let centroX = this.xNave + this.w / 2;
    let centroY = this.yNave + this.h / 2;

    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;

    let dx = jogadorX - centroX;
    let dy = jogadorY - centroY;

    let distancia = sqrt(dx * dx + dy * dy);

    if (distancia > 0) {
      this.xNave += (dx / distancia) * this.velocidade;
      this.yNave += (dy / distancia) * this.velocidade;
    }
  }
}

class Poison extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'purple', 40, 40, 1, random(0.9,1.1), 0.5, imgPoison, 1.5, direcao, y, "Poison");
  }

  criarTiro() {
    somTiroInimigo.play()
    somTiroInimigo.rate(random(0.8, 1.5));
    return new Bullet(
      this.xNave + this.w / 2,
      this.yNave + this.h,
      0,
      1,
      'purple',
      imgTiroPoison,
      40, // Largura 3 vezes maior
      40  // Altura 3 vezes maior
    );
  }
}

class FishBones extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'purple', 40, 40, 1, random(0.9,1.1), 1, imgFishBones, 1.5, direcao, y, "Fishbones");
    this.recuperacao = 0;
  }

  automove(speed, limit) {
    if (this.vida > 0) {
      this.xNave += speed * this.velocidade * this.direcao;

      if (this.direcao == 1 && this.xNave > limit + 10) {
        this.xNave = -this.w;
      }

      if (this.direcao == -1 && this.xNave < -this.w - 10) {
        this.xNave = limit;
      }
    }
    else{
      return;
    }
  }
  
  show() {
    if (this.vida >= 1) {
      image(
      this.imagem,
      this.xNave - (this.imgW - this.w) / 2,
      this.yNave - (this.imgH - this.h) / 2,
      this.imgW,
      this.imgH
      );
    } else{
      image(
        imgFishBones2,
        this.xNave - (this.imgW - this.w) / 2,
        this.yNave - (this.imgH - this.h) / 2,
        this.imgW,
        this.imgH
      );
    }
  }

  criarTiro() {
    if(this.vida>0){
      somTiroInimigo.play()
      somTiroInimigo.rate(random(0.8, 1.5));
      return new Bullet(
        this.xNave + this.w / 2,
        this.yNave + this.h,
        0,
        1,
        'white',
        imgTiroFishBone,
        16,
        16, 
        2
      );
    }
  }

  incapacitado() {
    if (this.vida < 1 && this.recuperacao === 0) {
      this.recuperacao = tempoJogo + random(29000, 33000);
    }
    if (this.recuperacao !== 0 && this.vida > 0) {
      fishBonesRespawn.play();
      fishBonesRespawn.rate(random(0.8, 1.2));
      this.recuperacao = 0;
      return;
    }
    if (this.recuperacao !== 0 && tempoJogo >= this.recuperacao) {
      fishBonesRespawn.play();
      fishBonesRespawn.rate(random(0.8, 1.2));
      this.vida = 1;
      this.recuperacao = 0;
    }
  }
}

class Prilili extends Inimigo {
  constructor(x, y, direcao = -1, yInicial) {
    super(x, y, 'purple', 15, 15, 1, 0.5, 99999, imgPrilili, 2.7, direcao, yInicial, "Prilili");
    this.raioCura = 90;
    this.intervaloCura = random(20000,45000);
    this.proximaCura = tempoJogo + this.intervaloCura;

    this.pulsoAtivo = false;
    this.tempoPulso = 500;
    this.inicioPulso = 0;
  }
  pulsoCurativo(enemies) {
    if (tempoJogo >= this.proximaCura) {
      prililiCura.play()
      prililiCura.rate(random(0.7, 1.0))

      for (let i = 0; i < enemies.length; i++) {
        let enemy = enemies[i];

        if (enemy === this) continue;

        let distancia = dist(
          this.xNave + this.w / 2,
          this.yNave + this.h / 2,
          enemy.xNave + enemy.w / 2,
          enemy.yNave + enemy.h / 2
        );
        if (distancia <= this.raioCura) {
          enemy.vida += 1;
        }
      }

      this.pulsoAtivo = true;
      this.inicioPulso = tempoJogo;

      this.proximaCura = tempoJogo + this.intervaloCura;
    }
  }
  showPulso() {
    if (this.pulsoAtivo) {

      let tempo = tempoJogo - this.inicioPulso;

      let progresso = tempo / this.tempoPulso;

      if (progresso >= 1) {
        this.pulsoAtivo = false;
        return;
      }

      let tamanho = this.raioCura * 1.1 * progresso;
      let transparencia = 255 * (1 - progresso);

      push();

      noFill();
      stroke(50, 255, 100, transparencia);
      strokeWeight(4);

      circle(
        this.xNave + this.w / 2,
        this.yNave + this.h / 2,
        tamanho
      );

      pop();
    }
  }
  automove(speed, limit) {
    this.xNave += speed * this.velocidade * this.direcao;

    let amplitude = 20; 
    let frequencia = 0.0012;
    this.yNave = this.yInicial + sin(tempoJogo * frequencia + this.xNave*0.005) * amplitude;

    if (this.direcao == 1 && this.xNave > limit + 10) {
      this.xNave = -this.w-10;
    }

    if (this.direcao == -1 && this.xNave < -this.w - 10) {
      this.xNave = limit+10;
    }
  }
}

class Escudeiro extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, 'pink', 40, 40, 2, random(0.4,0.6), 1.5, imgEscudeiro, 1.5, direcao, y, "Escudeiro");
  }
}

class Escudo extends Inimigo {
  constructor(x, y, direcao=1) {
    super(x, y, 'pink', 600, 80, 9999, 0, 999999, imgEscudoEscudeiro, 1, direcao, y, "escudo");
  }
}

class Aqua extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, 'pink', 40, 40, 2, random(0.9,1.1), 1.5, imgAqua, 1.5, direcao, y, "Helvetica Aqua");
  }
  criarTiro() {
    return new BulletAqua(
      this.xNave + this.w / 2,
      this.yNave + this.h,
      0,
      1.5,
      'pink',
      imgTiroAqua,
      16,
      16,
      1
    );
  }
}

class Nevasco extends Inimigo {
  constructor(x, y, velocidade, direcao=1) {
    super(x, y, "#bec4ef", 80, 80, 8, velocidade, 999999, imgNevasco, 1.5, direcao, y, "Nevasco");
    this.dano=0;
  }

  automove() {
    let centroX = this.xNave + this.w / 2;
    let centroY = this.yNave + this.h / 2;
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;
    let dx = jogadorX - centroX;
    let dy = jogadorY - centroY;
    let distancia = sqrt(dx * dx + dy * dy);
    if (distancia > 0) {
      this.xNave += (dx / distancia) * 1.15;
      this.yNave += (dy / distancia) * this.velocidade;
    }
  }
}