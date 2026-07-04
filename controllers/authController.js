import {
  getAllUsersData,
  registerUser as registerUserService,
  loginUser as loginUserService,
} from "../services/authService.js";

export const registerUser = async (req, res) => {
  try {
    const user = await registerUserService(req.body);

    const { password, ...userWithoutPassword } = user.toJSON();

    res.status(201).json({
      message: "User Created Successfully",
      userWithoutPassword,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersData();

    res.status(200).json({
      message: "All Users Successfully fetched",
      users,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const loginUser = async (req, res) => {
  try {
    const user = await loginUserService(req.body);
    res.status(200).json({
      message: "User Found",
      ...user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
