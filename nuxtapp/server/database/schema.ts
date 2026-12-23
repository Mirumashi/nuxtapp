import { mysqlTable, int, varchar, timestamp } from "drizzle-orm/mysql-core";

export const users = mysqlTable('users', {
  userid: int('userid').autoincrement().primaryKey(),
  username: varchar('username', { length: 255 }),
  userpassword: varchar('userpassword', { length: 255 }),
  userFullname: varchar('userFullname', { length: 255 }),
  useremail: varchar('useremail', { length: 255 }).notNull().unique(),
  usercreatedAt: timestamp('usercreated_at').defaultNow()
})
