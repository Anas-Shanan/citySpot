import City from "../models/City.js";
import { uploadImage, deleteImage } from "../libs/cloudinary.js";

export const createCity = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name)
      return res.status(400).json({ msg: " city name is not available" });

    if (!req.files || req.files.length !== 3)
      return res.status(400).json({
        msg: " we need three bilders ",
      });

    const uploadPromises = req.files.map((file) => uploadImage(file.buffer));
    const uploadedImages = await Promise.all(uploadPromises);

    const city = new City({
      name,
      images: uploadedImages,
    });

    await city.save();
    res.status(201).json({ msg: "city added", city });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error!" });
  }
};

export const getAllCities = async (req, res) => {
  try {
    const cities = await City.find();
    res.status(200).json({ cities, count: cities.length });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Server error!" });
  }
};
