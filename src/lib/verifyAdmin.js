import jwt from "jsonwebtoken";

export function verifyAdmin(request) {

    try {

        const token = request.cookies.get("adminToken")?.value;

        if (!token) {
            return null;
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        return decoded;

    } catch {

        return null;

    }

}