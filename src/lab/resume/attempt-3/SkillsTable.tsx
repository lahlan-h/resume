import type { SkillGroup } from '../../../content/types'
import styles from './DateRail.module.css'

/** The line between the two columns continues the rail on wide screens. */
export function SkillsTable({ skillGroups, labelledById }: { skillGroups: SkillGroup[]; labelledById: string }) {
  return (
    <table className={styles.skillsTable} aria-labelledby={labelledById}>
      <tbody>
        {skillGroups.map((skillGroup) => (
          <tr key={skillGroup.groupName}>
            <th className={styles.skillGroupName} scope="row">
              {skillGroup.groupName}
            </th>
            <td className={styles.skillsCell}>
              <ul className={styles.skills}>
                {skillGroup.skills.map((skill) => (
                  <li key={skill} className={styles.skill}>
                    {skill}
                  </li>
                ))}
              </ul>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
