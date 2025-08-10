'use client'

import { useState, useEffect, Suspense } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useForm } from "react-hook-form"
// import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"
import { Building2, User, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuthStore } from "@/store/auth-store"
import type { UserType } from "@/types"

const registerSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
  userType: z.enum(['buyer', 'seller']),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
})

type RegisterForm = z.infer<typeof registerSchema>

export default function RegisterPage() {
  const router = useRouter()
  const { register: registerUser, isLoading, setUserType } = useAuthStore()
  const [selectedType, setSelectedType] = useState<UserType | null>(null)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterForm>()

  useEffect(() => {
    // Default to buyer if URL param is not available during static export
    const typeParam = (typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('type') : null) as UserType | null
    const effectiveType = typeParam && (typeParam === 'buyer' || typeParam === 'seller') ? typeParam : null
    if (effectiveType) {
      setSelectedType(effectiveType)
      setValue('userType', effectiveType)
      setUserType(effectiveType)
    }
  }, [setValue, setUserType])

  const onSubmit = async (data: RegisterForm) => {
    try {
      await registerUser(data)
      router.push('/onboarding')
    } catch (error) {
      console.error('Registration failed:', error)
    }
  }

  const handleUserTypeSelect = (type: UserType) => {
    setSelectedType(type)
    setValue('userType', type)
    setUserType(type)
  }

  return (
    <Suspense>
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Create Your Account
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Join the future of M&A matchmaking
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Get Started</CardTitle>
              <CardDescription>
                First, tell us what type of user you are
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!selectedType && (
                <div className="grid grid-cols-2 gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleUserTypeSelect('seller')}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:border-gray-700 dark:hover:border-primary-500 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    <Building2 className="h-8 w-8 mx-auto mb-2 text-primary-600" />
                    <div className="font-medium text-gray-900 dark:text-white">Seller</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">I want to sell my business</div>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleUserTypeSelect('buyer')}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:border-gray-700 dark:hover:border-primary-500 dark:hover:bg-primary-900/20 transition-colors"
                  >
                    <User className="h-8 w-8 mx-auto mb-2 text-primary-600" />
                    <div className="font-medium text-gray-900 dark:text-white">Buyer</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">I want to buy a business</div>
                  </motion.button>
                </div>
              )}

              {selectedType && (
                <motion.form
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-center p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                    {selectedType === 'seller' ? (
                      <Building2 className="h-5 w-5 text-primary-600 mr-2" />
                    ) : (
                      <User className="h-5 w-5 text-primary-600 mr-2" />
                    )}
                    <span className="font-medium text-primary-700 dark:text-primary-300">
                      Registering as a {selectedType}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedType(null)}
                      className="ml-auto text-sm text-primary-600 hover:text-primary-700"
                    >
                      Change
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      {...register('firstName')}
                      error={errors.firstName?.message}
                    />
                    <Input
                      label="Last Name"
                      {...register('lastName')}
                      error={errors.lastName?.message}
                    />
                  </div>

                  <Input
                    label="Email Address"
                    type="email"
                    {...register('email')}
                    error={errors.email?.message}
                  />

                  <Input
                    label="Password"
                    type="password"
                    {...register('password')}
                    error={errors.password?.message}
                  />

                  <Input
                    label="Confirm Password"
                    type="password"
                    {...register('confirmPassword')}
                    error={errors.confirmPassword?.message}
                  />

                  <Button
                    type="submit"
                    className="w-full"
                    loading={isLoading}
                    disabled={isLoading}
                  >
                    Create Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </motion.form>
              )}

              <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{" "}
                <Link href="/auth/login" className="text-primary-600 hover:text-primary-700 font-medium">
                  Sign in
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </Suspense>
  )
}
