# Friends Birthday Website

A reusable birthday website template for GitHub Pages. It keeps the original typography, colours, layout, visual effects and animations, while using friendly birthday wording instead of romantic/personalised copy.

## Quick setup (no coding required)

1. Download or fork this repository.
2. Open **`config.js`**.
3. Change the birthday person's name, date, optional age, music title and music filename.
4. Create a file named 'assets' and 'assetbook', put your photos into the `assets/` and `assetbook/` folders.
5. Update the photo filenames in `config.js` so they match your files.
6. Commit and push the changes to GitHub.

### The only file most people need to edit: `config.js`

```js
window.BIRTHDAY_CONFIG = {
  name: "Alex",
  date: "2027-04-18", // YYYY-MM-DD
  age: "21",          // Optional; use "" to hide it
  introTitle: "HAPPY BIRTHDAY, FRIEND!",
  musicTitle: "Our Birthday Playlist",
  music: "music.mp3",
  photos: {
    cover: "assetbook/cover.png",
    feature: "assetbook/main-photo.webp",
    gallery: [
      "assets/img1.jpg",
      "assets/img2.png",
      "assets/img3.webp",
      "assets/img4.jpg",
      "assets/img5.jpg",
      "assets/img6.jpg",
      "assets/img7.jpg"
    ],
    book: [
      "assetbook/book1.jpg",
      "assetbook/book2.jpg",
      "assetbook/book3.jpg",
      "assetbook/book4.jpg"
    ]
  }
};
```

Use your own date in `YYYY-MM-DD` format. The website automatically formats the date for the page and countdown.

## Adding photos

- `photos.cover`: welcome-screen and memory-book cover image.
- `photos.feature`: large editorial cover image.
- `photos.gallery`: up to seven images used in the photo gallery, floating photo cards and camera.
- `photos.book`: four images used inside the flip-book.

JPG, JPEG, PNG, WEBP and GIF are supported. Filenames and letter case must match exactly (GitHub Pages hosting is case-sensitive).

## Changing the music

Place your audio file in the project root, then set `music` in `config.js` to its filename, for example `"birthday-song.mp3"`. MP3, OGG and WAV are supported by modern browsers. The browser may wait for the visitor's first click before playing audio.

## Publish with GitHub Pages

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Wait for GitHub Pages to publish the site.

## Project files

- `index.html` — page structure and birthday content.
- `style.css` — original design, fonts, layout, colours and animations.
- `script.js` — countdown, gallery, camera, book, music controls and interactions.
- `config.js` — simple personalisation settings; edit this file first.
- `assets/` — gallery photos.
- `assetbook/` — cover and keepsake-book photos.
- `music.mp3` — sample/default soundtrack; replace it with your own audio.

## Notes

- No build tools, frameworks or package installation are required.
- Keep all paths relative so the site works on GitHub Pages project URLs.
- To preserve the design, avoid editing `style.css` unless you intentionally want to customise the appearance.
- Only use photos, audio and other media that you own or have permission to publish.
