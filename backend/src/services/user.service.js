const userModel = require("../models/user.model");

const createUser = async (user) => {
    if (!user.name) {
        throw new Error("Name is required");
    }

  return await userModel.createUser(user);
};

const getAllUsers = async () => {   
  return await userModel.getAllUsers();
};

const getUserById = async (id) => {
  return await userModel.getUserById(id);
};

const updateUser = async (id, user) => {
  return await userModel.updateUser(id, user);
};

const deleteUser = async (id) => {
  return await userModel.deleteUser(id);
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
