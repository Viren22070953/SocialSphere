const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const connectDB = require("../db/db");

describe("Post APIs", () => {

  let token = "";
  let postId = "";

  beforeAll(async () => {

    await connectDB();

    const unique = Date.now();

    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send({
        username: `postuser${unique}`,
        email: `postuser${unique}@gmail.com`,
        password: "123456"
      });

    token = registerResponse.headers["set-cookie"];
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("Create Post", async () => {

    const response = await request(app)
      .post("/api/post/create")
      .set("Cookie", token)
      .send({
        caption: "My first test post"
      });

    console.log(response.body);

    postId = response.body.post._id;

    expect(response.statusCode).toBe(201);

  });

  test("Like Post", async () => {

    const response = await request(app)
      .post(`/api/post/like/${postId}`)
      .set("Cookie", token);

    console.log(response.body);

    expect(response.statusCode).toBe(200);

  });

});