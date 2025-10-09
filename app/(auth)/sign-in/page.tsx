'use client';
import FooterLink from "@/components/forms/FooterLink";
import InputField from "@/components/forms/InputField";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";


const SignIn = () => {
    const {register, handleSubmit, control, formState: {isSubmitting, errors}} = useForm<SignInFormData>({
        defaultValues: {
            email: '',
            password: ''
        },
        mode: 'onBlur'
    });

    const onSubmit = async (data: SignInFormData) => {
        try {
            console.log(data);
        } catch(e) {
            console.log(e)
        }
    }
    return ( 

        <>
            <h1 className="form-title">Welcome back</h1>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                <InputField
                    name="email"
                    type="email"
                    placeholder="john@xyz.com"
                    label="Email"
                    register={register}
                    error={errors.email}
                    validation={
                        {required: "Email is required", minLength: 2, pattern: /^\w+@\w+\.\w+$/, message: "Email address is required"}
                    }
                />

                <InputField 
                    name="password"
                    label="Password"
                    placeholder="Enter your password"
                    register={register}
                    type="password"
                    error={errors.password}
                    validation={{required: "Password is required", minLength: 8}}
                />
                <Button type="submit" className="yellow-btn mt-5 w-full">
                    {isSubmitting ? "Signing in...": "Log in"}
                </Button>
                <FooterLink text="New here, " linkText="Sign up" href="/sign-up" />
            </form>
        </>
     );
}
 
export default SignIn;