import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model } from 'mongoose';
import { User } from 'src/schemas/user.schema';
import { CreateUsersDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserSettings } from 'src/schemas/usersettings.schema';

@Injectable({})
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(UserSettings.name) private settingsModel: Model<UserSettings>,
  ) {}

  async getAllUsers() {
    const allUsers = await this.userModel.find().populate('settings');
    return allUsers;
  }

  async getUserById(id: string) {
    const isValidId = mongoose.Types.ObjectId.isValid(id);
    console.log(isValidId);
    if (!isValidId) {
      return new NotFoundException('User not found');
    }
    const user = await this.userModel.findById(id).populate('settings');
    if (!user) {
      return new NotFoundException('User with this id does not exist.');
    }
    return user;
  }

  async createUser({ settings, ...userData }: CreateUsersDto) {
    if (settings) {
      const newSettings = new this.settingsModel(settings);
      const savedSettings = await newSettings.save();
      const newUser = new this.userModel({
        ...userData,
        settings: savedSettings._id,
      });
      return newUser.save();
    }
    const newUser = new this.userModel(userData);
    return newUser.save();
  }

  async deleteUser(id: string) {
    const deletedUser = await this.userModel.findByIdAndDelete(id);
    if (deletedUser) {
      return `User with ${id} ID deleted successfully.`;
    }
    if (!deletedUser) {
      return new NotFoundException('User does not exist.');
    }
  }

  async updateUser(id: string, userData: UpdateUserDto) {
    const idValidId = mongoose.Types.ObjectId.isValid(id);
    if (!idValidId) {
      return new BadRequestException('Please enter a valid id');
    }
    const updatedUser = await this.userModel.findByIdAndUpdate(id, userData);
    if (updatedUser) {
      return { message: 'User updated', success: true };
    }
  }
}
