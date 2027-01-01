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
    name: "Hot Wheels",
    pictures: [
      "images/hotwheels-1.jpg",
      "images/hotwheels-2.jpg",
      "images/hotwheels-3.jpg",
      "images/hotwheels-4.jpg"
    ],
    video: "",
    price: "$5",
    description: "Description coming soon",
    reviews: "Hot Wheels tracks is a fun game where you put your car in and race it as fast as you can. When it reaches the end You'll want to do it again and again because it's non stop fun when the car goes up and up and down and down through the loops. You will sense an emotion that you've never sensed before.",
    website: "https://shop.mattel.com/collections/hot-wheels-track-sets",
    reserved: false
  },
  {
    name: "Gravity Maze",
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
    price: "$5",
    description: "Gravity Maze is an exciting game where you have to build Towers, put balls in it, and get them to the red box the target. ",
    reviews: "This is a fun game because you learn how to build things that are successful. And there are also like passages so that you can understand, and then you can make up your own games. The cards that are in it can give you challenges. So if you're bored, you can do a few of those.",
    website: "https://www.thinkfun.com/products/gravity-maze",
    reserved: false
  },
  {
    name: "Train of Thought",
    pictures: [
      "images/train-of-thought-1.jpg",
      "images/train-of-thought-2.jpg",
      "images/train-of-thought-3.jpg",
      "images/train-of-thought-4.jpg",
      "images/train-of-thought-5.jpg",
      "images/train-of-thought-6.jpg",
      "images/train-of-thought-7.jpg"
    ],
    video: "",
    price: "$5",
    description: "Description coming soon",
    reviews: "Reviews coming soon",
    website: "https://www.skillmatics.in/products/train-of-thought-card-game-of-exciting-questions-ages-6",
    reserved: false
  },
  {
    name: "RC Monster Truck",
    pictures: [
      "images/rc-monster-truck-1.jpg",
      "images/rc-monster-truck-2.jpg",
      "images/rc-monster-truck-3.jpg",
      "images/rc-monster-truck-4.jpg",
      "images/rc-monster-truck-5.jpg"
    ],
    video: "",
    price: "$5",
    description: "Description coming soon",
    reviews: "Reviews coming soon",
    website: "",
    reserved: false
  },
  {
     name: "Lego Plane",
     pictures: [
       "images/lego-plane-1.jpg",
       "images/lego-plane-2.jpg",
       "images/lego-plane-3.jpg"
     ],
     video: "",
     price: "$5",
     description: "Description coming soon",
     reviews: "Reviews coming soon",
     website: "",
     reserved: false
   },
   {
      name: "Picture Word Bingo",
      pictures: [
        "images/picture-word-bingo-1.jpg",
        "images/picture-word-bingo-2.jpg"
      ],
      video: "",
      price: "$5",
      description: "Description coming soon",
      reviews: "Reviews coming soon",
      website: "",
      reserved: false
    },
    {
       name: "Ninjago Legacy Lego",
       pictures: [
         "images/ninjago-legacy-lego-1.jpg",
         "images/ninjago-legacy-lego-2.jpg",
         "images/ninjago-legacy-lego-3.jpg"
       ],
       video: "",
       price: "$5",
       description: "Description coming soon",
       reviews: "Reviews coming soon",
       website: "",
       reserved: false
     },
     {
        name: "Mega Bloks",
        pictures: [],
        video: "",
        price: "$5",
        description: "Description coming soon",
        reviews: "Reviews coming soon",
        website: "",
        reserved: false
      },
      {
         name: "Contraptions",
         pictures: [],
         video: "",
         price: "$5",
         description: "They just have to do  Simple stacking, and then if the when the ball runs over it, they will be happy when the ball goes successfully to its Target",
         reviews: "Contraptions is a very fun game for people who have just even a ping pong ball and who are about ages 5, 6, 7, 8, because they will learn to build things more easily without glue or stacking or any adhesive. .",
         
         website: "",
         reserved: false
       },
       {
          name: "Simon Says",
          pictures: [],
          video: "",
          price: "$5",
          description: "Description coming soon",
          reviews: "Reviews coming soon",
          website: "",
          reserved: false
        },
];
