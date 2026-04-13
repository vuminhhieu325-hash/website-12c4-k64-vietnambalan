const gallery = document.getElementById("gallery");

// load danh sách file
fetch("media.json")
  .then((res) => res.json())
  .then((files) => {
    files.forEach((file) => {
      const item = document.createElement("div");
      item.className = "item";

      let element;

      // 👉 kiểm tra loại file
      if (file.match(/\.(mp4|webm|ogg)$/i)) {
        element = document.createElement("video");
        element.src = "media/" + file;
        element.controls = true;
      } else {
        element = document.createElement("img");
        element.src = "media/" + file;
        element.loading = "lazy";
      }

      // 👉 click phóng to
      element.onclick = () => {
        const popup = document.createElement("div");
        popup.className = "lightbox";

        let big;

        if (file.match(/\.(mp4|webm|ogg)$/i)) {
          big = document.createElement("video");
          big.src = element.src;
          big.controls = true;
          big.autoplay = true;
        } else {
          big = document.createElement("img");
          big.src = element.src;
        }

        popup.appendChild(big);

        popup.onclick = () => popup.remove();

        document.body.appendChild(popup);
      };

      item.appendChild(element);
      gallery.appendChild(item);
    });
  });
