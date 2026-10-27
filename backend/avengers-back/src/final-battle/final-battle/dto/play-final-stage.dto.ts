import { IsIn, IsNotEmpty, IsString, ValidateIf } from 'class-validator';
import { FinalCommandType } from '../model/final-battle-screen.model';

const FINAL_COMMAND_TYPES: FinalCommandType[] = ['START', 'CHOOSE_ACTION', 'ABANDON'];

/**
 * DTO del body de POST /final-stage/play.
 *
 *  - `START`         → solo cuando la final está en READY. Arranca el combate.
 *  - `CHOOSE_ACTION` → solo cuando está ACTIVE. Requiere `actionId`.
 *  - `ABANDON`       → solo cuando está ACTIVE. Termina la final.
 *
 * El `actionId` es opaco: se envía tal cual vino en `GET /final-stage`
 * (dentro de `actions[].options[].actionId`). No se reconstruye, no se
 * reenvían target ni costo.
 */
export class PlayFinalStageDto {
  @IsIn(FINAL_COMMAND_TYPES)
  type!: FinalCommandType;

  /** Obligatorio solo cuando type = CHOOSE_ACTION. Se envía tal cual vino. */
  @ValidateIf((o: PlayFinalStageDto) => o.type === 'CHOOSE_ACTION')
  @IsString()
  @IsNotEmpty()
  actionId?: string;
}
