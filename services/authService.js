import { User } from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (userData) => {
  const { username, email, password } = userData;

  if (!username || !email || !password) {
    const error = new Error("Username, email, and password are required");
    error.status = 400;
    throw error;
  }

  const user = await User.findOne({
    where: { email: email },
  });
  if (user) {
    const error = new Error("User already exists");
    error.status = 409;
    throw error;
  }
  const hashedPassword = await bcrypt.hash(password, 10);

  const hashedUser = await User.create({
    username,
    email,
    password: hashedPassword,
  });
  return hashedUser;
};

export const loginUser = async (userData) => {
  const { email, password } = userData;

  if (!email || !password) {
    const error = new Error("Email and password are required");
    error.status = 400;
    throw error;
  }

  const user = await User.findOne({
    where: { email: email },
  });
  if (!user) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }

  const token = await generateToken(user);

  const { password: _, ...userWithoutPassword } = user.toJSON();

  return {
    token,
    user: userWithoutPassword,
  };
};

export const generateToken = async (user) => {
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    },
  );
  console.log(token);
  return token;
};

// export const createUser = async (userData) => {
//   const user = await User.create(userData);
//   return user;
// };

export const getAllUsersData = async () => {
  const users = await User.findAll();
  return users;
};
