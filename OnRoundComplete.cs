using UnityEngine;

public class OnRoundComplete : MonoBehaviour
{
    [Tooltip("Assign your stats panel here")]
    public GameObject statsPanel;

    /// <summary>
    /// Call this method when the round ends to show the stats panel on top.
    /// </summary>
    public void ShowStatsPanel()
    {
        if (statsPanel != null)
        {
            statsPanel.SetActive(true);
            // Bring it to the front of its parent canvas
            statsPanel.transform.SetAsLastSibling();
        }
    }
}
