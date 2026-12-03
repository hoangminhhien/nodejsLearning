/**
 * Updated by trungquandev.com's author on August 17 2023
 * YouTube: https://youtube.com/@trungquandev
 * "A bit of fragrance clings to the hand that gives flowers!"
 */

import express from 'express'
import { CONNECT_DB, GET_DB } from '~/config/mongodb'
import 'dotenv/config'
import { API_V1 } from '~/routes/v1'
import { errorHandlingMiddleware } from '~/middlewares/errorHandlingMiddleware'
const START_SERVER = () => {
  const app = express()
  const hostname = 'localhost'
  const port = 8017

  app.use(express.json())
  app.use('/v1', API_V1)
  app.use(errorHandlingMiddleware)
  app.listen(port, hostname, () => {
    // eslint-disable-next-line no-console
    console.log(`Hello ${process.env.AUTHOR} Trung Quan Dev, I am running at ${ hostname }:${ port }/`)
  })
}
(async () => {
  try {
    await CONNECT_DB()
    START_SERVER()
  } catch (error) {
    // console.log(error)
    process.exit(0)
  }
})()

