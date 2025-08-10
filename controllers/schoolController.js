const { addSchool, getAllSchols } = require("../models/schoolModels");
const { getDistance } = require("../utils/distance");

async function createSchool(req, res) {
  try {
    const { name, address, latitude, longitude } = req.body;
    if (!name || !address || !latitude || !longitude) {
      return res.status(400).json({ error: "All Field are required" });
    }

    if (isNaN(latitude) || isNaN(longitude)) {
      return res
        .status(400)
        .json({ error: "Latitude and Longitude must be valid numbers" });
    }
    const data = await addSchool(name, address, latitude, longitude);
    res
      .status(201)
      .json({ message: "School management created succesfully", data });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server error" });
  }
}

async function listSchools(req, res) {
  try {
    const userLat = req.query.latitude;
    const userLon = req.query.longitude;

    if (isNaN(userLat) || isNaN(userLon)) {
      return res
        .status(400)
        .json({ error: "Valid latitude and longitude are required" });
    }

    const schools = await getAllSchols();

    const sortedSchools = schools
      .map((school) => ({
        ...school,
        distance: getDistance(
          Number(userLat),
          Number(userLon),
          school.latitude,
          school.longitude
        ),
      }))
      .sort((a, b) => a.distance - b.distance);
    res.status(200).json({ data: sortedSchools });
  } catch (error) {
    res.status(500).json({ error: "Server Error" + error });
  }
}

module.exports = { createSchool, listSchools };
