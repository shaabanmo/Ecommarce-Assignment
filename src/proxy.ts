import { NextResponse } from "next/server"
import { auth } from "./auth"

export default auth(function (request){


    const isAuthPage=['/login','register','/cart'].some((route)=>route.includes(request.nextUrl.pathname))
    const isCartPage = request.nextUrl.pathname === '/cart'
    if(isAuthPage){
        if(request.auth){
            return NextResponse.redirect("http://localhost:3000/")
        }
        return NextResponse.next()
    }
    if(isCartPage){
        if(request.auth){
            return NextResponse.next()
        }
        return NextResponse.redirect("http://localhost:3000/")
    }



})





export const config ={
    matcher:['/login','/register','/cart']
}