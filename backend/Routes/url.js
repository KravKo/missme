import express from "express"
import {handelLoginRequest, handelSignupRequest} from '../controllers/auth.controllers.js'

const Routes = express.Router();


Routes.post('/login',handelLoginRequest)

Routes.post('/signup', handelSignupRequest)

export default Routes;