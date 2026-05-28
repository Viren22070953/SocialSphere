const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const connectDB = require("../db/db");

describe("User APIs", () => {

  let token = "";

  beforeAll(async () => {
    await connectDB();

    const unique = Date.now();

    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send({
        username: `user${unique}`,
        email: `user${unique}@gmail.com`,
        password: "123456"
      });

    token = registerResponse.headers["set-cookie"];
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("Get My Profile", async () => {

    const response = await request(app)
      .get("/api/user/me")
      .set("Cookie", token);

    console.log(response.body);

    expect(response.statusCode).toBe(200);

  });

  test("Update Profile", async () => {

    const response = await request(app)
      .put("/api/user/update")
      .set("Cookie", token)
      .send({
        username: "updateduser",
        bio: "Backend Developer"
      });

    console.log(response.body);

    expect(response.statusCode).toBe(200);

  });

});