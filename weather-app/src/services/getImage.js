export const getImage = (weather) => {
  return fetch(
    `https://momchilbg.github.io/image-cdn/data/weather/${weather}.json`,
  )
    .then((res) => res.json())
    .then((files) => {
      const index = Math.floor(Math.random() * files.length);
      const fileName = files[index];

      return `https://momchilbg.github.io/image-cdn/images/weather/${weather}/${fileName.file}`;
    });
};

//######################################//
//Using a local server to fetch the images
//######################################//

// export const getImage = (weather) => {
//   return fetch(`http://localhost:3000/gallery/${weather}`);
// }

// WeatherCard.jsx -> changeImage()

// const changeImage = (weather) => {
//   return getImage(weather)
//     .then((response) => response.blob())
//     .then((blob) => {
//       const imgUrl = URL.createObjectURL(blob);
//       const newImg = document.createElement('img');
//       newImg.src = imgUrl;
//       newImg.className = 'bg-image';

//       newImg.onload = () => {
//         imgContainer.appendChild(newImg);
//         newImg.offsetHeight;
//         const oldImg = imgContainer.querySelector('.visible');
//         newImg.classList.add('visible');

//         if (oldImg) {
//           newImg.addEventListener(
//             'transitionend',
//             () => {
//               oldImg.remove();
//             },
//             { once: true },
//           );
//         }
//       };
//     });
// };
