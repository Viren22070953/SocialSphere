const request = require("supertest");
const mongoose = require("mongoose");

const app = require("../app");
const connectDB = require("../db/db");

describe("Follow APIs", () => {

  let token1 = "";
  let user1Id = "";
  let user2Id = "";

  beforeAll(async () => {

    await connectDB();

    const unique = Date.now();

    // USER 1
    const user1Response = await request(app)
      .post("/api/auth/register")
      .send({
        username: `user1${unique}`,
        email: `user1${unique}@gmail.com`,
        password: "123456"
      });

    // ✅ FIXED: Extract token from cookie header
    token1 = user1Response.headers["set-cookie"][0];
    user1Id = user1Response.body.user._id;

    console.log("User 1 Token:", token1);
    console.log("User 1 ID:", user1Id);

    // USER 2
    const user2Response = await request(app)
      .post("/api/auth/register")
      .send({
        username: `user2${unique}`,
        email: `user2${unique}@gmail.com`,
        password: "123456"
      });

    // ✅ FIXED: Extract ID from user2Response.body.user._id
    user2Id = user2Response.body.user._id;

    console.log("User 2 ID:", user2Id);

  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  test("Follow User", async () => {

    // ✅ FIXED: Correct URL format - /follow/${user2Id} instead of /follow/:id${user2Id}
    const response = await request(app)
      .post(`/api/user/follow/${user2Id}`)
      .set("Cookie", token1);

    console.log("Follow Response:", response.body);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("User Followed Successfully");

  });

});