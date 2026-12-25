import env from '#start/env'
import app from '@adonisjs/core/services/app'
import { defineConfig, services } from '@adonisjs/drive'

/** With a trailing slash, a CDN address that contains a path keeps its last segment. */
const cdnUrl = env.get('CDN_URL')?.replace(/\/*$/, '/')

const driveConfig = defineConfig({
  default: env.get('DRIVE_DISK'),

  /**
   * The services object can be used to configure multiple file system
   * services each using the same or a different driver.
   */
  services: {
    /** Backblaze B2, through its S3 compatible API. */
    s3: services.s3({
      credentials: {
        accessKeyId: env.get('S3_KEY', ''),
        secretAccessKey: env.get('S3_SECRET', ''),
      },
      region: env.get('S3_REGION', ''),
      bucket: env.get('S3_BUCKET', ''),
      endpoint: env.get('S3_ENDPOINT'),
      visibility: 'public',
      cdnUrl,
      /* The bucket decides who can read. This also avoids one request per picture on each page. */
      supportsACL: false,
      forcePathStyle: true,
      /* B2 does not need the extra checksums that the AWS client adds by default. */
      requestChecksumCalculation: 'WHEN_REQUIRED',
      responseChecksumValidation: 'WHEN_REQUIRED',
    }),
    fs: services.fs({
      location: app.makePath('tmp'),
      serveFiles: true,
      routeBasePath: '/uploads',
      visibility: 'public',
    }),
  },
})

export default driveConfig

declare module '@adonisjs/drive/types' {
  export interface DriveDisks extends InferDriveDisks<typeof driveConfig> {}
}
