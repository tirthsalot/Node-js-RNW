import passport from "passport";

import googlePassport from "passport-google-oauth20"; 

import userModel from "../model/userModel.js";

import dotenv from "dotenv";


dotenv.config({ path: "./.env"});

const googleStrategy = googlePassport.Strategy;

passport.use(
  new googleStrategy(
    {
      clientID: process.env.G_CLIENT_ID,
      clientSecret: process.env.G_CLIENT_SECRET,
      callbackURL: process.env.callbackURL,
    },
    async function (accessToken, refreshToken, profile, done) {
      try {
        const alreadyUser = await userModel.findOne({ googleId: profile.id });

        if (!alreadyUser) {
          const newUser = await userModel.create({
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0]?.value,
          });
          done(null, newUser);
        } else {
          done(null, alreadyUser);
        }
      } catch (error) {
        console.log(error.message)
      }
    },
  ),
);

passport.serializeUser((user,done)=>{
  done(null,user.id);
})
passport.deserializeUser(async (id,done)=>{
  try {
    
    const user = await userModel.findById(id);
    done(null,user);
  } catch (error) {
    done(error,null);
  }
})
export default passport;
