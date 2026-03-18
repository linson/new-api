package model

import (
	"github.com/QuantumNous/new-api/common"
)

// HotSkill 热门技能，用于展示从 skills.sh / clawhub.com 同步的热门技能
type HotSkill struct {
	Id          int    `json:"id"`
	Name        string `json:"name" gorm:"size:256;not null"`
	Description string `json:"description,omitempty" gorm:"type:text"`
	InstallURL  string `json:"install_url,omitempty" gorm:"type:text"`
	Source      string `json:"source,omitempty" gorm:"size:64"`
	IconURL     string `json:"icon_url,omitempty" gorm:"type:text"`
	SortOrder   int    `json:"sort_order" gorm:"default:0"`
	Status      int    `json:"status" gorm:"default:1"`
	CreatedTime int64  `json:"created_time" gorm:"bigint"`
	UpdatedTime int64  `json:"updated_time" gorm:"bigint"`
}

func (s *HotSkill) Insert() error {
	now := common.GetTimestamp()
	s.CreatedTime = now
	s.UpdatedTime = now
	return DB.Create(s).Error
}

func (s *HotSkill) Update() error {
	s.UpdatedTime = common.GetTimestamp()
	return DB.Save(s).Error
}

func (s *HotSkill) Delete() error {
	return DB.Delete(s).Error
}

func GetHotSkillByID(id int) (*HotSkill, error) {
	var s HotSkill
	err := DB.First(&s, id).Error
	if err != nil {
		return nil, err
	}
	return &s, nil
}

func GetAllHotSkills(offset int, limit int) ([]*HotSkill, error) {
	var skills []*HotSkill
	err := DB.Order("sort_order DESC, id DESC").Offset(offset).Limit(limit).Find(&skills).Error
	return skills, err
}

// GetAllHotSkillsEnabled 获取所有启用的热门技能（前台展示用）
func GetAllHotSkillsEnabled() ([]*HotSkill, error) {
	var skills []*HotSkill
	err := DB.Where("status = ?", 1).Order("sort_order DESC, id DESC").Find(&skills).Error
	return skills, err
}

func SearchHotSkills(keyword string, offset int, limit int) ([]*HotSkill, int64, error) {
	db := DB.Model(&HotSkill{})
	if keyword != "" {
		like := "%" + keyword + "%"
		db = db.Where("name LIKE ? OR description LIKE ? OR source LIKE ?", like, like, like)
	}
	var total int64
	if err := db.Count(&total).Error; err != nil {
		return nil, 0, err
	}
	var skills []*HotSkill
	if err := db.Offset(offset).Limit(limit).Order("sort_order DESC, id DESC").Find(&skills).Error; err != nil {
		return nil, 0, err
	}
	return skills, total, nil
}

func CountHotSkills() (int64, error) {
	var total int64
	err := DB.Model(&HotSkill{}).Count(&total).Error
	return total, err
}
