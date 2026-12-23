/*
  BIRTHDAY WEBSITE SETTINGS
  -------------------------
  Edit only this file to personalise the website.
  Keep your photos in the folders shown below and use their exact filenames.
  Supported photo formats: .jpg, .jpeg, .png, .webp, .gif
*/
window.BIRTHDAY_CONFIG = {
  // Birthday person's display name
  name: "Your Friend",

  // Birthday date in YYYY-MM-DD format (24-hour local time)
  date: "2027-01-01", // Change this to the actual birthday
  age: "", // Optional. Example: "19". Leave blank to hide an age.

  // Words shown in the birthday intro and music player
  introTitle: "HAPPY BIRTHDAY, FRIEND!",
  musicTitle: "A Birthday Song",

  // Background music file. Replace music.mp3 with your own audio file.
  music: "music.mp3",

  // Main photo locations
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
