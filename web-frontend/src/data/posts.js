const posts = [
  {
    profilePhoto: "default-profile.jpg",
    name: "Lalit Routray",
    username: "lalit_12",
    text: "Hii there i am from iiit bhubaneswar",
    imageUrl:
      "https://img.magnific.com/free-photo/closeup-shot-beautiful-butterfly-with-interesting-textures-orange-petaled-flower_181624-7640.jpg?semt=ais_hybrid&w=740&q=80",
    likes: 5,
    dislikes: 2,
    comments: [],
  },
  {
    profilePhoto: "google.png",
    name: "Rahul",
    username: "rahul_1",
    text: " Hii i am from Delhi",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT37wXtP1_u55-LJQb1W5_jDZ3TTmiwzNz9rjtvBrmJTskCgLdSHRiULbQ&s=10",
    likes: 10,
    dislikes: 0,
    comments: [
      {
        name: "ajay",
        text: "fhbvhjv",
        createdAt: new Date().toISOString(),
      },
      {
        name: "kavya",
        text: "sfhbvf",
        createdAt: new Date().toISOString(),
      },
    ],
  },
];
export default posts;
