self.__BUILD_MANIFEST = {
  "/books": [
    "static/chunks/pages/books.js"
  ],
  "/login": [
    "static/chunks/pages/login.js"
  ],
  "/pix": [
    "static/chunks/pages/pix.js"
  ],
  "/register": [
    "static/chunks/pages/register.js"
  ],
  "__rewrites": {
    "afterFiles": [],
    "beforeFiles": [],
    "fallback": []
  },
  "sortedPages": [
    "/_app",
    "/_error",
    "/api/auth/login",
    "/api/auth/register",
    "/api/books",
    "/api/books/[id]",
    "/api/payments",
    "/books",
    "/login",
    "/pix",
    "/register"
  ]
};self.__BUILD_MANIFEST_CB && self.__BUILD_MANIFEST_CB()