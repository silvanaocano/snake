window.onload = function () {
    const canvas = document.getElementById("quadro");
    const ctx = canvas.getContext("2d");
  
    const TAM = 15;
    const VEL = 150;
  
    let pontos = 0;
    let gameOver = false;
  
    const snake = [];
    snake.push({ x: 60, y: 60, vx: 0, vy: 0 });
  
    let comida = gerarComida();
  
    function gerarComida() {
      let nova;
      let colide;
      do {
        nova = {
          x: Math.floor(Math.random() * (canvas.width / TAM)) * TAM,
          y: Math.floor(Math.random() * (canvas.height / TAM)) * TAM,
          l: TAM,
          a: TAM
        };
        // Verifica se a nova comida colide com qualquer parte da cobra
        colide = snake.some(part => part.x === nova.x && part.y === nova.y);
      } while (colide);
      return nova;
    }
  
    function desenharCobra() {
      ctx.fillStyle = "green";
      snake.forEach(part => ctx.fillRect(part.x, part.y, TAM, TAM));
    }
  
    function desenharComida() {
      ctx.fillStyle = "red";
      ctx.fillRect(comida.x, comida.y, TAM, TAM);
    }
  
    function moverCobra() {
      // Mover corpo
      for (let i = snake.length - 1; i > 0; i--) {
        snake[i].x = snake[i - 1].x;
        snake[i].y = snake[i - 1].y;
      }
      // Mover cabeça
      snake[0].x += snake[0].vx;
      snake[0].y += snake[0].vy;
    }
  
    function detectarColisao() {
      const cabeca = snake[0];
  
      // Parede
      if (
        cabeca.x < 0 || cabeca.x >= canvas.width ||
        cabeca.y < 0 || cabeca.y >= canvas.height
      ) {
        return true;
      }
  
      // Corpo
      for (let i = 1; i < snake.length; i++) {
        if (cabeca.x === snake[i].x && cabeca.y === snake[i].y) {
          return true;
        }
      }
  
      return false;
    }
  
    function loop() {
      if (gameOver) {
        ctx.fillStyle = "red";
        ctx.font = "20px Arial";
        ctx.fillText("Game Over!", 90, 150);
        ctx.fillText("Pontos: " + pontos, 100, 180);
        return;
      }
  
      moverCobra();
  
      if (detectarColisao()) {
        gameOver = true;
        loop();
        return;
      }
  
      // Comer
      if (snake[0].x === comida.x && snake[0].y === comida.y) {
        snake.push({ x: snake[snake.length - 1].x, y: snake[snake.length - 1].y });
        pontos++;
        comida = gerarComida();
      }
  
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      desenharComida();
      desenharCobra();
  
      // Pontos
      ctx.fillStyle = "black";
      ctx.font = "16px Arial";
      ctx.fillText("Pontos: " + pontos, 10, 20);
  
      setTimeout(loop, VEL);
    }
  
    // Movimentação
    window.addEventListener("keydown", function (e) {
      const head = snake[0];
  
      if (e.key === "ArrowLeft" && head.vx === 0) {
        head.vx = -TAM; head.vy = 0;
      }
      if (e.key === "ArrowRight" && head.vx === 0) {
        head.vx = TAM; head.vy = 0;
      }
      if (e.key === "ArrowUp" && head.vy === 0) {
        head.vy = -TAM; head.vx = 0;
      }
      if (e.key === "ArrowDown" && head.vy === 0) {
        head.vy = TAM; head.vx = 0;
      }
    });
  
    loop();
  };
  