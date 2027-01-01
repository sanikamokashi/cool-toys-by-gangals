// ===============================================
//  THE TOY LIST
//  This is the only file you need to change to
//  add, edit or hide a toy!
// ===============================================
//
// To ADD a toy: copy one whole toy, from { to },
// paste it at the end of the list, and change the words.
// Don't forget the comma between toys!
//
// What each line means:
//   name        - the toy's name (it shows on the box and the toy page)
//   pictures    - the photos, inside [ ] with commas between them.
//                 The FIRST photo shows on the home page box.
//                 All of them show in the carousel on the toy page.
//                 Leave it [] for now and a placeholder box will show.
//   video       - a short video, like "images/hotwheels.mp4"
//                 ("" = no video). It shows at the end of the carousel.
//   price       - how much it costs, exactly how you want it to show,
//                 like "$5" or "$1 each" ("" = no price shown yet)
//   description - words about the toy
//   reviews     - what people think of the toy
//   website     - the toy maker's web page ("" if there isn't one)
//   reserved    - true = hidden from the home page, false = showing

const toys = [
  {
    name: "hotwheels",
    pictures: [
      "images/hotwheels-1.jpg",
      "images/hotwheels-2.jpg",
      "images/hotwheels-3.jpg",
      "images/hotwheels-4.jpg"
    ],
    video: "",
    price: "",
    description: "Description coming soon",
    reviews: "Reviews coming soon",
    website: "https://shop.mattel.com/collections/hot-wheels-track-sets",
    reserved: false
  },
  {
    name: "gravity maze",
    pictures: [
      "images/gravity-maze-1.jpg",
      "images/gravity-maze-2.jpg",
      "images/gravity-maze-3.jpg",
      "images/gravity-maze-4.jpg",
      "images/gravity-maze-5.jpg",
      "images/gravity-maze-6.jpg",
      "images/gravity-maze-7.jpg"
    ],
    video: "images/gravity-maze.mp4",
    price: "",
    description: "Description coming soon",
    reviews: "Reviews coming soon",
    website: "https://www.thinkfun.com/products/gravity-maze",
    reserved: false
  },
  {
    name: "train of thought",
    pictures: [
      "images/train-of-thought-1.jpg",
      "images/train-of-thought-2.jpg",
      "images/train-of-thought-3.jpg",
      "images/train-of-thought-4.jpg",
      "images/train-of-thought-5.jpg"
    ],
    video: "",
    price: "",
    description: "Description coming soon",
    reviews: "Reviews coming soon",
    website: "https://www.skillmatics.in/products/train-of-thought-card-game-of-exciting-questions-ages-6",
    reserved: false
  }
];
