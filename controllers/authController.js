import {
  getAllUsersData,
  registerUser as registerUserService,
  loginUser as loginUserService,
} from "../services/authService.js";

export const registerUser = async (req, res, next) => {
  try {
    const user = await registerUserService(req.body);

    const { password: _password, ...userWithoutPassword } = user.toJSON();

    res.status(201).json({
      message: "User Created Successfully",
      userWithoutPassword,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await getAllUsersData();

    res.status(200).json({
      message: "All Users Successfully fetched",
      users,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const user = await loginUserService(req.body);
    res.status(200).json({
      message: "User Found",
      ...user,
    });
  } catch (error) {
    next(error);
  }
};
