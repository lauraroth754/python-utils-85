export interface RetryOptions {
  retries?: number
  delay?: number
  factor?: number
}

export async function retryOperation<T>(
  operation: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const retries = options.retries ?? 3
  const delay = options.delay ?? 1000
  const factor = options.factor ?? 2

  let currentDelay = delay
  
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await operation()
    } catch (error) {
      if (attempt === retries) {
        throw error
      }
      await new Promise((resolve) => setTimeout(resolve, currentDelay))
      currentDelay *= factor
    }
  }

  throw new Error('Maximum retry attempts reached')
}
