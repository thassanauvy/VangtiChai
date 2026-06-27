package com.hassan.vangtichai

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform