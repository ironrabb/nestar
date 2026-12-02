import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
	getHello(): string {
		return 'nestar-apiga hush kelibsiz!';
	}
}
