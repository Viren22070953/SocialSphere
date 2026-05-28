const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const connectDB = require("../db/db");

describe("Notification APIs", () => {

  let token1 = "";
  let token2 = "";

  let postId = "";

  beforeAll(async () => {

    await connectDB();

    const unique = Date.now();

    // USER 1
    const user1 = await request(app)
      .post("/api/auth/register")
      .send({
        username: `notify1${unique}`,
        email: `notify1${unique}@gmail.com`,
        password: "123456"
      });

    token1 = user1.headers["set-cookie"];

    // USER 2
    const user2 = await request(app)
      .post("/api/auth/register")
      .send({
        username: `notify2${unique}`,
        email: `notify2${unique}@gmail.com`,
        password: "123456"
      });

    token2 = user2.headers["set-cookie"];

    // USER 1 creates post
    const postResponse = await request(app)
      .post("/api/post/create")
      .set("Cookie", token1)
      .send({
        caption: "Notification Test Post"
      });

    postId = postResponse.body.post._id;

    // USER 2 likes USER 1 post
    await request(app)
      .post(`/api/post/like/${postId}`)
      .set("Cookie", token2);

  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("Fetch Notifications", async () => {

    const response = await request(app)
      .get("/api/notification")
      .set("Cookie", token1);

    console.log(response.body);

    expect(response.statusCode).toBe(200);

  });

});