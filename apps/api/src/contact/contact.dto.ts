import { IsEmail, IsIn, IsNumber, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export const CONTACT_TOPICS = ["role", "freelance", "advisory", "tech", "other"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];

export class ContactDto {
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  name!: string;

  @IsEmail()
  @MaxLength(120)
  email!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  message!: string;

  @IsOptional()
  @IsIn(CONTACT_TOPICS)
  topic?: ContactTopic;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  source?: string;

  /** Honeypot — must stay empty. */
  @IsOptional()
  @IsString()
  @MaxLength(200)
  website?: string;

  @IsOptional()
  @IsString()
  audioData?: string;

  @IsOptional()
  @IsNumber()
  audioDuration?: number;

  @IsOptional()
  @IsString()
  transcript?: string;
}
