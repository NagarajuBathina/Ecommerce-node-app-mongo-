import jwt from "jsonwebtoken";

export const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, process.env.ACCESS_TOKEN!, {
    expiresIn: "7d",
  });
};
