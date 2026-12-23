import { eq } from 'drizzle-orm'
import {users} from '../database/schema'
export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const {userid,usercreated_at, ...updatedata} =body

    const [result] = await
    db.update(users).set({...updatedata}).where(eq(users.userid,Number(userid)))

    return {
        status: result.affectedRows>0,
        data: result.affectedRows,
    }
});
