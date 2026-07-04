import { User } from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (userData) => {
  const { username, email, password } = userData;
  const user = await User.findOne({
    where: { email: email },
  });
  if (user) {
    throw new Error("User Already Exits");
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
  const { username, email, password } = userData;
  const user = await User.findOne({
    where: { email: email },
  });
  if (!user) {
    throw new Error("Invalid Email or Password");
  }
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid Email or Password");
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
