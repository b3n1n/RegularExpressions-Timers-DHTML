// 1. Создайте на странице div и дайте ему внешний отступ 150 пикселей.
      // Используя JS выведите в консоль отступ от него
      const margin = document.getElementById("margin");
      const styles = getComputedStyle(margin);
      console.log(styles.margin);

      // 2. Создайте программу секундомер
      //* Секундомер будет иметь 3 кнопки «Старт, Стоп, Сброс»
      //* При нажатии на кнопку стоп фон секундомера должен быть красным, старт - зеленый, сброс - серый * Вывод счетчиков в формате ЧЧ:ММ:СС
      //* Реализуйте задачу используя синтаксис ES6 и стрелочные функции
      const timer = document.querySelector("#timer");
      const start = document.querySelector("#start");
      const stop = document.querySelector("#stop");
      const reset = document.querySelector("#reset");
      let miliseconds = 0,
        seconds = 0,
        minutes = 0,
        flag = false,
        inter;
      start.onclick = () => {
        if (flag) return;
        if(timer.classList.contains('timer-reset')){
        timer.classList.toggle("timer-reset");
        }
        if(timer.classList.contains('timer-stop')){
        timer.classList.toggle("timer-stop");
        }
        timer.classList.toggle("timer-start");
        inter = setInterval(() => {
          miliseconds++;

          if (miliseconds === 100) {
            miliseconds = 0;
            seconds++;

            if (seconds === 60) {
              seconds = 0;
              minutes++;
            }
          }
          timer.innerText =
            `${String(minutes).padStart(2, "0")}:` +
            `${String(seconds).padStart(2, "0")}:` +
            `${String(miliseconds).padStart(2, "0")}`;
        }, 10);
        flag = true;
      };
      stop.onclick = () => {
        if(timer.classList.contains('timer-reset')){
        timer.classList.toggle("timer-reset");
        }
        if(timer.classList.contains('timer-start')){
        timer.classList.toggle('timer-start')
        }
        timer.classList.add("timer-stop");
        flag = false;
        clearInterval(inter);
      };
      reset.onclick = () => {
        if(timer.classList.contains('timer-stop')){
        timer.classList.toggle('timer-stop')
        }
        if(timer.classList.contains('timer-start')){
        timer.classList.toggle('timer-start')
        }
        timer.classList.toggle("timer-reset");
        timer.innerText = "00:00:00";
      };

      // 3. Реализуйте программу проверки телефона
      //* Используя JS создайте поле для ввода телефона и кнопку сохранения
      //* Пользователь должен ввести номер телефона в формате 000-000-00-00-00
      //* После того как пользователь нажимает кнопку сохранить проверьте правильность ввода номера,
      // если номер правильный сделайте зеленый фон и используя document.location
      // переведите пользователя на страницу https://risovach.ru/upload/2013/03/mem/toni-stark_13447470_big_.jpeg
      // если будет ошибка, отобразите ее в диве к input.
      let input = document.createElement("input");
      let btn = document.createElement("button");
      let pattern = /^\d{3}-\d{3}-\d{2}-\d{2}-\d{2}$/;
      input.value = "Enter phone";
      btn.innerText = "Save";
      btn.classList.add = "save_phone";
      document.body.appendChild(input);
      document.body.appendChild(btn);

      btn.onclick = () => {
        let value = document.querySelector("input").value;
        if (value.match(pattern)) {
          document.body.style.backgroundColor = "green";
          document.location =
            "https://risovach.ru/upload/2013/03/mem/toni-stark_13447470_big_.jpeg";
        } else {
          let div = document.createElement("div");
          div.innerText = "Wrong number.";
          document.body.appendChild(div);
        }
      };

      //4. Слайдер
      //Создайте слайдер, который каждые 3 сек будет менять изображение
      //Изображение для отображения, можно использовать любые 5 картинок на свое усмотрение.
      //Можно как вариант взять с сайта https://space.vn.ua/space-images/sun/
      let img = document.createElement("img");
      img.setAttribute(
        "src",
        "https://space.vn.ua/media_data/image/so002.jpg.310x310_q85_autocrop_crop-smart.jpg",
      );
      img.style.display = 'block'
      document.body.appendChild(img);
      let count = 0;
      let arr = [
        "https://space.vn.ua/media_data/image/so005.jpg.310x310_q85_autocrop_crop-smart.jpg",
        "https://space.vn.ua/media_data/image/so017.jpg.310x310_q85_autocrop_crop-smart.jpg",
        "https://space.vn.ua/media_data/image/so027.jpg.310x310_q85_autocrop_crop-smart.jpg",
      ];
      inter = setInterval(() => {
        img.setAttribute("src", arr[count % 3]);
        count++;
      }, 3000);