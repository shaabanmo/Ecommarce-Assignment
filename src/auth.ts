
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { json } from 'stream/consumers';
 
export interface signinRes {
  message: string
  user: User
  token: string
}

export interface User {
  _id?: string
  id?: string
  name: string
  email: string
  role: string
}



export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
        credentials:{
            email: {
      type: "email",
      label: "Email",
      placeholder: "johndoe@gmail.com",
    },
    password: {
      type: "password",
      label: "Password",
      placeholder: "*****",
    },
        },
        async authorize(credentials){
            const response=await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                method:'POST',
                body:JSON.stringify({email:credentials.email,password:credentials.password}),
                headers:{
                    'content-type': 'application/json'
                }
            })

            const data:signinRes = await response.json()
            
            if(!response.ok || data.message !== "success"){
                return null
            }

            return {
                id:data.user._id ?? data.user.id ?? data.user.email,
                email:data.user.email,
                name:data.user.name,
                accessToken:data.token

            }

        }
    })
  ],
  callbacks:{

    async jwt({user,token}){
        if(user){

            token.accessToken=user.accessToken
        }
        return token
    },
    async session({session,token}){
        session.accessToken=token.accessToken
        if (session.user) session.user.id=token.sub

        return session

    }
  },
  pages:{
    signIn:"/login",
    
  }
})