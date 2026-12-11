class Inimigo extends Nave {
  #vida;
  #velocidade;
  #intervaloTiro;
  #direcao;
  #nextShot;

  constructor(x, y, cor, l, a, vida, velocidade, intervaloTiro, imagem, escala = 1, direcao = 1) {
    super(x, y, cor, imagem);

    this.w = l;
    this.h = a;

    this.#vida = vida;
    this.#velocidade = velocidade;
    this.#intervaloTiro = intervaloTiro;

    this.imgW = l * escala;
    this.imgH = a * escala;
    this.#direcao = direcao;

    this.#nextShot = millis() + random(1000, 7000) * intervaloTiro;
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
}



class Bigy extends Inimigo {
  constructor(x, y) {
    super(x, y, 'pink', 80, 80, 4, 1, 1, imgBigy, 1.5, 1);
  }
}

class Smol extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'purple', 10, 10, 1, 1, 1.5, imgSmol, 4, direcao);
  }
}

class Tresda extends Inimigo {
  constructor(x, y) {
    super(x, y, 'white', 40, 40, 1, 1, 1, imgTresda, 1.5, 1);
  }
}

class Ray extends Inimigo {
  constructor(x, y, direcao = -1) {
    super(x, y, 'red', 40, 40, 1, 0.5, 0.3, imgRay, 1.5, direcao);
  }
}

class Speed extends Inimigo {
  constructor(x, y, direcao = 1) {
    super(x, y, '#27ff0a', 40, 40, 1, 3, 1.5, imgSpeed, 1.5, direcao);
  }
}


class Tracker extends Inimigo {
  constructor(x, y) {
    super(x, y, "#f97901", 40, 40, 2, 0.23, 999999, imgTracker, 1.5);
  }

  automove() {
    // Centro do Tracker
    let centroX = this.xNave + this.w / 2;
    let centroY = this.yNave + this.h / 2;

    // Centro do jogador
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;

    // Direção até o jogador
    let dx = jogadorX - centroX;
    let dy = jogadorY - centroY;

    let distancia = sqrt(dx * dx + dy * dy);

    // Move lentamente na direção do jogador
    if (distancia > 0) {
      this.xNave += (dx / distancia) * this.velocidade;
      this.yNave += (dy / distancia) * this.velocidade;
    }
  }
}
class muzzle extends Inimigo {
  constructor(x, y) {
    super(x, y, '#ff0000', 40, 40, 2, 0, 1, imgmuzzle, 1.5, 1);
  }

  criarTiro() {
    // Centro do muzzle
    let muzzleX = this.xNave + this.w / 2;
    let muzzleY = this.yNave + this.h;

    // Centro do jogador
    let jogadorX = player.xNave + 10;
    let jogadorY = player.yNave + 10;

    // Distância entre o muzzle e o jogador
    let dx = jogadorX - muzzleX;
    let dy = jogadorY - muzzleY;

    let distancia = sqrt(dx * dx + dy * dy);

    // Calcula a direção do tiro
    let direcaoX = dx / distancia;
    let direcaoY = dy / distancia;

    // Cria a bala na direção calculada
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
        velocidade: 1,
        intervaloTiro: 0.2,
        imagem: imgBigy//imgLemeca1
      },

      "11": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: 2,
        intervaloTiro: 0.4,
        imagem: imgBigy//imgLemeca11
      },

      "12": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: 2,
        intervaloTiro: 0.4,
        imagem: imgBigy//imgLemeca12
      },

      "13": {
        w: 40,
        h: 40,
        vida: 2,
        velocidade: 2,
        intervaloTiro: 0.4,
        imagem: imgBigy//imgLemeca13
      },

      "111": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca111
      },

      "112": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca112
      },

      "121": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca121
      },
      "122": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca122
      },
      "131": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca131
      },
      "132": {
        w: 10,
        h: 10,
        vida: 1,
        velocidade: 3,
        intervaloTiro: 1,
        imagem: imgBigy//imgLemeca132
      }
    };

    let dados = config[estagio];

    // Define a escala
    let escala = 1.5;

    // Aumenta a escala dos Lemecas finais
    if (["111", "112", "121", "122", "131", "132"].includes(estagio)) {
      escala = 4;
    }

    super(
      x, y, 'pink',
      dados.w, dados.h,
      dados.vida, dados.velocidade,
      dados.intervaloTiro, dados.imagem, escala, direcao
    );

    this.estagio = estagio;
  }
}

class Mother extends Inimigo {
  constructor(x, y) {
    super(x, y, "pink", 80, 80, 8, 1, 9999, imgBigy, 1.5);

    this.direcao = -1;

    this.proximoSmol = millis() + random(8000, 10000);
  }

  automove() {
    // Movimento horizontal
    this.xNave += this.velocidade * this.direcao;

    // Inverte a direção ao atingir as bordas
    if (this.xNave <= 0 || this.xNave + this.w >= 600) {
      this.direcao *= -1;
    }

    // Criação dos Smols
    if (millis() >= this.proximoSmol) {
      enemies.push(new MotherSmol(
        this.xNave + this.w / 2,
        this.yNave + this.h + 30
      ));
      this.proximoSmol = millis() + random(8000, 10000);
      spawn.play();
      spawn.speed(random(0.6, 1));
      spawn.elt.preservesPitch = false;
    }
  }
}

class MotherSmol extends Smol {
  constructor(x, y) {
    super(x, y);
    this.velocidade = 0.7;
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
    super(x, y, 'purple', 40, 40, 1, 1.0, 0.5, imgRay, 1.5, direcao);
  }

  criarTiro() {
    return new Bullet(
      this.xNave + this.w / 2,
      this.yNave + this.h,
      0,
      1,
      'purple',
      balaInimiga,
      40, // Largura 3 vezes maior
      40  // Altura 3 vezes maior
    );
  }
}