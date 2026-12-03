"use server";

import { createServerSupabaseClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export async function signUpAction(formData: FormData) {
    const firstName = String(formData.get("first_name") ?? "").trim();
    const lastName = String(formData.get("last_name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!firstName || !lastName || !email || !password) {
        console.error("All fields are required.");
        return;
    }

    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: {
                first_name: firstName,
                last_name: lastName
            }
        }
    });

    if (error) {
        console.error(error.message);
        return;
    }

    if (!data.user) {
        console.error("Registration was not successful.");
        return;
    }

    redirect("/movies");
}

export async function signOutAction() {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
    redirect("/");
}

export type AuthActionState = { error?: string } | undefined;

export async function signInAction(
    _prev: AuthActionState,
    formData: FormData
): Promise<AuthActionState> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!email || !password) {
        return { error: "Email and password are required!" };
    }

    const supabase = await createServerSupabaseClient();

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password
    });

    if (error) {
        return { error: error.message };
    }

    redirect("/movies");
}