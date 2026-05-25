import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class UserSettings {
  @Prop({ defautl: false })
  receiveNotification?: boolean;

  @Prop({ default: false })
  receiveEmails?: boolean;

  @Prop({ default: false })
  receiveSMS?: boolean;
}

export const UserSettingsSchema = SchemaFactory.createForClass(UserSettings);
