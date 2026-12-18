import superjson from "superjson";
export type InputType={id?:string};
export type OutputType={deleted:boolean};
export const deleteAccountChecks=async(body:InputType={},init?:RequestInit):Promise<OutputType>=>{const r=await fetch("/_api/account-checks-delete",{method:"POST",body:superjson.stringify(body),...init,headers:{"Content-Type":"application/json",...(init?.headers??{})}});if(!r.ok)throw new Error("Could not delete account history.");return superjson.parse<OutputType>(await r.text());};
