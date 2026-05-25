import {
  IsBoolean,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class UserSettingsDto {
  @IsOptional()
  @IsBoolean()
  receiveNotification?: boolean;

  @IsOptional()
  @IsBoolean()
  receiveEmails?: boolean;

  @IsOptional()
  @IsBoolean()
  receiveSMS?: boolean;
}

export class CreateUsersDto {
  @IsString()
  username: string;

  @IsString()
  displayName: string;

  @IsString()
  avatarUrl: string;

  @IsOptional()
  @ValidateNested()
  settings?: UserSettingsDto;
}
