# Step 1 - Install dependencies
FROM public.ecr.aws/docker/library/node:22-alpine AS deps
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Step 2 - Build the app
FROM public.ecr.aws/docker/library/node:22-alpine AS builder
WORKDIR /app

COPY .env .env.production
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Step 3 - Build the final image
FROM public.ecr.aws/docker/library/node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

#  Create a secure user
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

# Copy over the build
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Set user and port
USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
