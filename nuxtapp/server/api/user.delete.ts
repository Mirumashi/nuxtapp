import { eq } from 'drizzle-orm'
import { users } from '../database/schema'
export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const body = await readBody(event).catch(() => null)
    const userid = query.userid ?? body?.userid

    const [result] = await


        db.delete(users).where(eq(users.userid, Number(userid)))

    return {
        status: result.affectedRows > 0,
        data: result.affectedRows,
    }
});
