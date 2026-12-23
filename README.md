# 🎂 Birthday Website

A beautiful, animated birthday website you can personalise for a friend
or family member --- without changing the HTML, CSS, or main JavaScript.

**Change the details in `config.js`, add your photos and music, and
publish your own birthday website with GitHub Pages.**

------------------------------------------------------------------------

## ✨ Features

-   🎉 Birthday countdown and welcome screen
-   📸 Photo gallery and memory booklet
-   🎵 Background music
-   💌 Friendly birthday messages and animations
-   📱 Responsive layout for desktop and mobile
-   🛠️ Simple customisation through one settings file
-   🚀 Free hosting with GitHub Pages

## 👀 Live Demo

After enabling GitHub Pages, add your website URL here:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

------------------------------------------------------------------------

## 🚀 Quick Setup

### Step 1 --- Get the project

Click **Code → Download ZIP** on GitHub and extract the ZIP file, or
clone the repository:

``` bash
git clone https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
```

### Step 2 --- Open the project

Open the extracted project folder in VS Code or another code editor.

### Step 3 --- Edit `config.js`

This is the main file you need to customise. Open `config.js` and update
the settings:

``` javascript
window.BIRTHDAY_CONFIG = {
  name: "Your Friend",
  date: "2027-01-01", // Format: YYYY-MM-DD
  age: "21",          // Optional; use "" to leave blank

  introTitle: "HAPPY BIRTHDAY, FRIEND!",
  musicTitle: "A Birthday Song",
  music: "music.mp3",

  photos: {
    cover: "assetbook/cover.jpg",
    feature: "assetbook/mainImg.png",

    gallery: [
      "assets/img1.jpg",
      "assets/img2.jpg",
      "assets/img3.jpg",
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

**What to change:**

  Setting            What it controls            Example
  ------------------ --------------------------- ---------------------------
  `name`             Birthday person's name      `"Messi"`
  `date`             Birthday date / countdown   `"2027-05-18"`
  `age`              Optional age text           `"20"`
  `introTitle`       Intro screen heading        `"HAPPY BIRTHDAY!"`
  `musicTitle`       Music player title          `"Our Favourite Song"`
  `music`            Audio file path             `"music.mp3"`
  `photos.cover`     Main cover photo            `"assetbook/cover.jpg"`
  `photos.feature`   Feature photo               `"assetbook/mainImg.png"`
  `photos.gallery`   Gallery pictures            Image paths in the array
  `photos.book`      Booklet pictures            Image paths in the array

Keep the quotation marks, commas, and brackets in place when editing the
file.

### Step 4 --- Add your photos

Put your images in the correct folders. The filenames in `config.js`
must match the actual filenames exactly.

``` text
your-project/
├── assets/
│   ├── img1.jpg
│   ├── img2.jpg
│   ├── img3.jpg
│   ├── img4.jpg
│   ├── img5.jpg
│   ├── img6.jpg
│   └── img7.jpg
│
└── assetbook/
    ├── cover.jpg
    ├── mainImg.png
    ├── book1.jpg
    ├── book2.jpg
    ├── book3.jpg
    └── book4.jpg
```

**Image tips** - You can use `.jpg`, `.jpeg`, `.png`, `.webp`, or `.gif`
images. - If you use a different filename or extension, update its path
in `config.js` too. - Keep image names simple; avoid special
characters. - Use good-quality photos and compress very large images so
the site loads faster. - Do not upload private photos unless you are
comfortable making them public in a public repository.

### Step 5 --- Add your music

The project includes a file named `music.mp3`.

To use your own song: 1. Add your audio file to the project root, next
to `index.html`. 2. Either rename it to `music.mp3`, or change the
`music` value in `config.js` to its filename.

For example:

``` javascript
music: "my-birthday-song.mp3",
```

Use audio you have permission to share. Browsers may require visitors to
tap the music button before playback starts.

### Step 6 --- Preview your website

Open `index.html` in your browser to check the page. For the most
reliable local preview, use the **Live Server** extension in VS Code.

Check that: - The name and birthday date are correct. - All photos
appear. - The music file path is correct. - The countdown shows the
expected date.

------------------------------------------------------------------------

## 🌐 Publish for Free with GitHub Pages

1.  Create a GitHub repository and upload all project files and folders.
2.  Make sure `index.html`, `config.js`, `script.js`, `style.css`, and
    `music.mp3` are in the repository root.
3.  Open the repository's **Settings**.
4.  Select **Pages** from the left sidebar.
5.  Under **Build and deployment**, choose **Deploy from a branch**.
6.  Select branch **`main`** and folder **`/(root)`**.
7.  Click **Save**.
8.  Wait for the Pages deployment to finish. Open the URL shown in the
    Pages settings.

For a project repository, the usual address is:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

Every time you push or upload a change to the selected branch, GitHub
Pages will publish the updated files. It may take a short time for
changes to appear.

------------------------------------------------------------------------

## 📁 Project Structure

``` text
birthday-website/
├── index.html
├── config.js       # Personalise the website here
├── script.js       # Website functionality
├── style.css       # Design, layout and animations
├── music.mp3       # Replace with your audio
├── assets/         # Gallery images
└── assetbook/      # Cover, feature and booklet images
```

## 🧩 Do I need to edit HTML, CSS or JavaScript?

**No, not for normal personalisation.** Most users only need to edit
`config.js` and replace the photos/music files.

-   `config.js` --- name, date, age, text, music and image paths
-   `index.html` --- page structure
-   `style.css` --- colours, fonts, layout and animations
-   `script.js` --- countdown and interactive behaviour

Only edit the last three files if you want to change how the website is
built or behaves.

## 🛠️ Troubleshooting

  -----------------------------------------------------------------------
  Problem                             What to check
  ----------------------------------- -----------------------------------
  Images are missing                  Confirm the folder, filename,
                                      extension and capitalisation match
                                      `config.js`.

  Music does not play                 Confirm the audio file exists and
                                      visitors have tapped the music
                                      control.

  Countdown is incorrect              Use `YYYY-MM-DD` and check the date
                                      in `config.js`.

  GitHub Pages shows 404              Check **Settings → Pages**, the
                                      selected branch/folder, and that
                                      `index.html` is in the published
                                      root.

  Changes are not visible             Wait for deployment to finish, then
                                      hard-refresh the browser.
  -----------------------------------------------------------------------

## 🤝 Contributions

Suggestions and improvements are welcome. Feel free to fork the project,
customise it, and share your improvements.

## 📄 License

Add a licence file if you want to specify how others may reuse, modify,
and distribute this project. Until a licence is added, do not assume
that the repository is open for unrestricted reuse.

------------------------------------------------------------------------

**Made for birthdays, friendship and unforgettable memories.** 🎈
