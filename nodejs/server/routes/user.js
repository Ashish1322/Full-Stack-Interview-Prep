import {Router} from "express"
import {getUser} from "../controllers/user.js"
import {isAuth} from "../middelwares/auth.js"

const router = Router();

router.get("/", isAuth, getUser)

export default router

