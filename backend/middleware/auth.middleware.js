import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

console.log("JWT Secret:", process.env.JWT_SECRET);


export const protectRoute = async (req, res, next) => {
    // Allow dummy-token for dev/test
    if (
      req.headers.authorization === 'Bearer dummy-token' ||
      req.cookies["jwt-linkedin"] === 'dummy-token'
    ) {
      req.user = {
        _id: '68110d9fec8dca6e8dd354ae', // Real MongoDB ObjectId from your logs
        name: 'Fateh Alam',
        email: 'aftabalam123463@gmail.com',
        type: 'Seeker',
        completedLessons: [
          {
            courseId: '683190d456ed288deb92dea7',
            moduleId: '683190d456ed288deb92deab',
            lessonId: '0000000156ed288deb92decf',
            completedAt: new Date('2025-05-24T09:26:52.571Z')
          },
          {
            courseId: '6831919c56ed288deb92deef',
            moduleId: '6831919c56ed288deb92def5',
            lessonId: '000000017d33224a14a6df89',
            completedAt: new Date('2025-05-24T10:42:35.169Z')
          },
          {
            courseId: '6831919c56ed288deb92deef',
            moduleId: '6831919c56ed288deb92def0',
            lessonId: '000000017d33224a14a6dfd2',
            completedAt: new Date('2025-05-24T11:31:54.440Z')
          },
          {
            courseId: '6831919c56ed288deb92deef',
            moduleId: '6831919c56ed288deb92def3',
            lessonId: '00000001cdafaa12fc553c5b',
            completedAt: new Date('2025-05-26T18:55:22.390Z')
          },
          {
            courseId: '683190d456ed288deb92dea7',
            moduleId: '683190d456ed288deb92dea8',
            lessonId: '0000000148f99e272a3f7702',
            completedAt: new Date('2025-05-27T11:32:32.486Z')
          }
        ]
      };
      return next();
    }
	try {
		const token = req.cookies["jwt-linkedin"];

		if (!token) {
			return res.status(401).json({ message: "Unauthorized - No Token Provided" });
		}

		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		if (!decoded) {
			return res.status(401).json({ message: "Unauthorized - Invalid Token" });
		}

		const user = await User.findById(decoded.userId).select("-password");

		if (!user) {
			return res.status(401).json({ message: "User not found" });
		}

		req.user = user;

		next();
	} catch (error) {
		console.log("Error in protectRoute middleware:", error);
		res.status(500).json({ message: "Internal server error" });
	}
};
