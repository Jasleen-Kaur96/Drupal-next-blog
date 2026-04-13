import { NextDrupal } from "next-drupal"

export const drupal = new NextDrupal(
  "http://drupal-demo.ddev.site",
  {
    auth: {
      username: "admin",
      password: "admin",
    },
  }
)
