import { User } from "../models/index.js";

export const createUser = async (userData) => {
  const user = await User.create(userData);
  return user;
};

export const getAllUsersData = async () => {
  const users = await User.findAll();
  return users;
};

export const getUserData = async (userData) => {
  const user = await User.findOne({
    where: { email: userData.email },
  });
  return user;
};
