import { redirect } from "next/navigation";


export default async function Collections() {
    return redirect('/collections/all')
}